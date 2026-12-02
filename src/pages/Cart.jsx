
import { Link } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../contexts/CartContext";
import "../styles/Cart.css";
import { placeOrder } from "../api/orderApi";
import { getTableNumber } from "../config";
import { trackOrder } from "../orderTracking";

function describeChanges(item) {
    const chosen = Object.values(item.choices ?? {});
    const removed = (item.removedIngredients ?? []).map(name => `No ${name.toLowerCase()}`);

    return [...chosen, ...removed].join(", ");
}

export default function Cart() {
    const {
        cartItems,
        updateQuantity,
        clearCart
    } = useCart();

    const [orderPlaced, setOrderPlaced] = useState(false);
    const [sending, setSending] = useState(false);
    const [sendError, setSendError] = useState(null);

    async function handleCheckout() {
        setSending(true);
        setSendError(null);

        try {
            const tableNumber = getTableNumber();
            const orderNumber = await placeOrder(tableNumber, cartItems);
            trackOrder({ id: orderNumber, tableNumber, items: cartItems });
            setOrderPlaced(true);
            clearCart();
        } catch (error) {
            // Keep the cart so the guest can try again
            setSendError(error.message);
        } finally {
            setSending(false);
        }
    }

    if (orderPlaced) {
        return (
            <div className="cart-page">
                <h1>Order sent!</h1>
                <p className="cart-empty">
                    The kitchen has received your order.
                </p>
                <Link to="/">Back to menu</Link>
            </div>
        );
    }

    if (cartItems.length === 0) {
        return (
            <div className="cart-page">
                <p className="cart-empty">Your cart is empty.</p>
                <Link to="/">Browse the menu</Link>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <table className="order-table">
                <thead>
                    <tr>
                        <th className="order-table__qty">Qt.</th>
                        <th>Items</th>
                        <th className="order-table__price">Price</th>
                    </tr>
                </thead>
                <tbody>
                    {cartItems.map(item => {
                        const changes = describeChanges(item);

                        return (
                            <tr key={item.cartKey}>
                                <td className="order-table__qty">
                                    <div className="qty-controls">
                                        <button
                                            type="button"
                                            onClick={() => updateQuantity(item.cartKey, item.quantity - 1)}
                                            aria-label={`One less ${item.name}`}
                                        >
                                            −
                                        </button>
                                        <span>{item.quantity}</span>
                                        <button
                                            type="button"
                                            onClick={() => updateQuantity(item.cartKey, item.quantity + 1)}
                                            aria-label={`One more ${item.name}`}
                                        >
                                            +
                                        </button>
                                    </div>
                                </td>
                                <td>
                                    {item.name}
                                    {changes && <span className="order-table__changes">{changes}</span>}
                                </td>
                                <td className="order-table__price">
                                    {(Number(item.price) * item.quantity).toFixed(2)}
                                </td>
                            </tr>
                        );
                    })}
                    <tr className="order-table__filler" aria-hidden="true">
                        <td /><td /><td />
                    </tr>
                </tbody>
            </table>

            <div className="cart-actions">
                {sendError && <p className="cart-error">{sendError}. Please try again.</p>}
                <button
                    type="button"
                    className="order-button"
                    onClick={handleCheckout}
                    disabled={sending}
                >
                    {sending ? "Sending..." : "Order"}
                </button>
            </div>
        </div>
    );
}
