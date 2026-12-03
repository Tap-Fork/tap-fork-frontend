
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/Cart.css";
import { fetchOrder } from "../api/orderApi";

export default function CurrentOrder() {
    const { orderNumber } = useParams();

    const [currentOrderItems, setCurrentOrderItems] = useState([]);

    useEffect(() => {
        fetchOrder(orderNumber)
            .then(order => setCurrentOrderItems(order?.items ?? []))
            .catch(() => setCurrentOrderItems([]));
    }, [orderNumber]);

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
                    {currentOrderItems.map(item => {
                        return (
                            <tr key={item.currentOrderKey}>
                                <td className="order-table__qty">
                                    <div className="qty-controls">
                                        <span>{item.quantity}</span>
                                    </div>
                                </td>
                                <td>
                                    {item.name}
                                </td>
                                <td className="order-table__price">
                                    {(Number(item.unitPrice) * item.quantity).toFixed(2)}
                                </td>
                            </tr>
                        );
                    })}
                    <tr className="order-table__filler" aria-hidden="true">
                        <td /><td /><td />
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
