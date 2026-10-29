
import { Link } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../contexts/CartContext";
import "../styles/Cart.css";

export default function Cart() {
    const {
        cartItems,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalPrice
    } = useCart();

    const [orderPlaced, setOrderPlaced] = useState(false);

    function handleCheckout() {
        // Temporary frontend-only checkout
        // Later we'll replace this with POST /orders

        setOrderPlaced(true);
        clearCart();
    }

    if (orderPlaced) {
        return (
            <div className="cart-page">
                <h1>Demo checkout complete!</h1>
                <p>
                    This was a frontend-only demonstration.
                    No order has been sent to the restaurant yet.
                </p>
                <Link to="/">Back to menu</Link>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <h1>Your Order</h1>

            {cartItems.length === 0 ? (
                <div>
                    <p>Your cart is empty.</p>
                    <Link to="/">Browse the menu</Link>
                </div>
            ) : (
                <>
                    {cartItems.map(item => (
                        <div className="cart-item" key={item.id}>
                            {item.imageUrl && (
                                <img
                                    src={`http://localhost:8080${item.imageUrl}`}
                                    alt={item.name}
                                    className="cart-item-image"
                                />
                            )}

                            <div>
                                <h3>{item.name}</h3>
                                <p>
                                    €{Number(item.price).toFixed(2)}
                                </p>

                                <div className="quantity-controls">
                                    <button
                                        onClick={() =>
                                            updateQuantity(
                                                item.id,
                                                item.quantity - 1
                                            )
                                        }
                                    >
                                        -
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button
                                        onClick={() =>
                                            updateQuantity(
                                                item.id,
                                                item.quantity + 1
                                            )
                                        }
                                    >
                                        +
                                    </button>
                                </div>

                                <button
                                    onClick={() =>
                                        removeFromCart(item.id)
                                    }
                                >
                                    Remove
                                </button>
                            </div>

                            <strong>
                                €{(
                                    Number(item.price) * item.quantity
                                ).toFixed(2)}
                            </strong>
                        </div>
                    ))}

                    <div className="cart-summary">
                        <h2>Total: €{totalPrice.toFixed(2)}</h2>

                        <button onClick={handleCheckout}>
                            Demo checkout
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}