import { useEffect, useRef, useState } from "react";
import { fetchOrder } from "../api/orderApi";
import { getTrackedOrders, markNotified, stopTracking } from "../orderTracking";
import { getTableNumber } from "../config";
import "../styles/OrderReadyNotifier.css";

// How often to ask the kitchen whether an order is ready
const POLL_INTERVAL_MS = 3000;

function playChime() {
    try {
        const audio = new AudioContext();
        [660, 880].forEach((frequency, index) => {
            const oscillator = audio.createOscillator();
            const gain = audio.createGain();
            const start = audio.currentTime + index * 0.18;

            oscillator.frequency.value = frequency;
            gain.gain.setValueAtTime(0.2, start);
            gain.gain.exponentialRampToValueAtTime(0.001, start + 0.4);
            oscillator.connect(gain).connect(audio.destination);
            oscillator.start(start);
            oscillator.stop(start + 0.4);
        });
    } catch {
        // No sound available, the popup is enough
    }
}

export default function OrderReadyNotifier() {
    // Orders that are ready but the guest hasn't closed the popup for yet
    const [readyOrders, setReadyOrders] = useState([]);
    const dialogRef = useRef(null);

    useEffect(() => {
        let active = true;

        async function checkOrders() {
            // Only this tab's table: other tabs in the same browser can be other tables
            const myOrders = getTrackedOrders().filter(order => order.tableNumber === getTableNumber());

            for (const tracked of myOrders) {
                try {
                    const order = await fetchOrder(tracked.id); // ts should return orderNumber not id

                    if (!order || order.status === "Delivered") {
                        stopTracking(tracked.id);
                    } else if (order.status === "Ready" && !tracked.notified) {
                        markNotified(tracked.id);

                        if (active) {
                            setReadyOrders(current => [...current, tracked]);
                            playChime();
                        }
                    }
                } catch {
                    // Server unreachable, try again next round
                }
            }
        }

        checkOrders();
        const timer = setInterval(checkOrders, POLL_INTERVAL_MS);

        return () => {
            active = false;
            clearInterval(timer);
        };
    }, []);

    const current = readyOrders[0];

    useEffect(() => {
        const dialog = dialogRef.current;

        if (current && !dialog.open) {
            dialog.showModal();
        } else if (!current && dialog.open) {
            dialog.close();
        }
    }, [current]);

    function dismiss() {
        setReadyOrders(orders => orders.slice(1));
    }

    return (
        <dialog
            ref={dialogRef}
            className="order-ready"
            onCancel={event => {
                event.preventDefault();
                dismiss();
            }}
            aria-labelledby="order-ready-title"
        >
            {current && (
                <div className="order-ready__content">
                    <span className="order-ready__icon" aria-hidden="true">🍽️</span>
                    <h2 id="order-ready-title">Your order is ready!</h2>
                    <ul className="order-ready__items">
                        {current.items.map((item, index) => (
                            <li key={index}>
                                <span className="order-ready__qty">{item.quantity}×</span> {item.name}
                            </li>
                        ))}
                    </ul>
                    <p className="order-ready__note">
                        It's on its way to table {current.tableNumber}. Enjoy your food!
                    </p>
                    <button type="button" className="order-ready__ok" onClick={dismiss}>
                        OK
                    </button>
                </div>
            )}
        </dialog>
    );
}
