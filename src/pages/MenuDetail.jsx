
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import "../styles/MenuDetail.css";
import { useCart } from "../contexts/CartContext";

export default function MenuDetail() {
    const { id } = useParams();

    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const { addToCart } = useCart();

    useEffect(() => {
        async function fetchItem() {
            setLoading(true);
            setError(null);
            setItem(null);

            try {
                const response = await fetch(
                    `http://localhost:8080/api/V1/items/${id}`
                );

                if (!response.ok) {
                    throw new Error(
                        response.status === 404
                            ? "Item not found"
                            : "Failed to fetch menu item"
                    );
                }

                const data = await response.json();
                setItem(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchItem();
    }, [id]);

    if (loading) {
        return <p>Loading item...</p>;
    }

    if (error) {
        return (
            <div className="detail-not-found">
                <h2>{error}</h2>
                <Link to="/">← Back to menu</Link>
            </div>
        );
    }

    if (!item) {
        return (
            <div className="detail-not-found">
                <h2>Item not found</h2>
                <Link to="/">← Back to menu</Link>
            </div>
        );
    }

    return (
        <div className="detail-page">
            <Link to="/" className="back-link">
                ← Back to menu
            </Link>

            <h2>{item.name}</h2>

            {item.imageUrl && (
                <img
                    src={`http://localhost:8080${item.imageUrl}`}
                    alt={item.name}
                    className="detail-image"
                />
            )}

            <p className="detail-price">
                €{Number(item.price).toFixed(2)}
            </p>

            <p className="detail-description">
                {item.description}
            </p>
            <button
            onClick={() => addToCart(item)}
            className="add-to-cart-button"
>
            Add to cart
            </button>
        </div>
    );
}