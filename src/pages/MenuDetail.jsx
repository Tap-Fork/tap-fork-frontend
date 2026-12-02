
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import "../styles/MenuDetail.css";
import { useCart } from "../contexts/CartContext";
import { fetchItem as fetchMenuItem, getImageUrl } from "../api/menuApi";
import IngredientList from "../components/IngredientList";

export default function MenuDetail() {
    const { id } = useParams();

    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [quantity, setQuantity] = useState(1);
    const [removedIngredients, setRemovedIngredients] = useState([]);
    const [choices, setChoices] = useState({});
    const [justAdded, setJustAdded] = useState(false);

    const { addToCart } = useCart();

    useEffect(() => {
        async function fetchItem() {
            setLoading(true);
            setError(null);
            setItem(null);
            setQuantity(1);
            setRemovedIngredients([]);
            setChoices({});

            try {
                const data = await fetchMenuItem(id);
                setItem(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchItem();
    }, [id]);

    useEffect(() => {
        if (!justAdded) {
            return;
        }

        const timer = setTimeout(() => setJustAdded(false), 1500);
        return () => clearTimeout(timer);
    }, [justAdded]);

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

    const ingredients = item.ingredients ?? [];

    // Groups default to their first option until the guest picks another one
    const selectedChoices = Object.fromEntries(
        ingredients
            .filter(ingredient => typeof ingredient === "object")
            .map(group => [group.name, choices[group.name] ?? group.options[0]])
    );

    function toggleIngredient(name) {
        setRemovedIngredients(current =>
            current.includes(name)
                ? current.filter(removed => removed !== name)
                : [...current, name]
        );
    }

    function chooseOption(groupName, option) {
        setChoices(current => ({ ...current, [groupName]: option }));
    }

    function handleAddToCart() {
        addToCart(item, {
            quantity,
            removedIngredients,
            choices: selectedChoices
        });
        setQuantity(1);
        setJustAdded(true);
    }

    return (
        <div className="detail-page">
            <div className="detail-layout">
                {getImageUrl(item) ? (
                    <img
                        src={getImageUrl(item)}
                        alt={item.name}
                        className="detail-image"
                    />
                ) : (
                    <div className="detail-image detail-image--placeholder" aria-hidden="true">
                        {item.name.charAt(0)}
                    </div>
                )}

                <div className="detail-info">
                    <div className="detail-heading">
                        <h2 className="detail-name">{item.name}</h2>
                        <span className="detail-price">
                            €{Number(item.price).toFixed(2)}
                        </span>
                    </div>

                    <p className="detail-description">
                        {item.description}
                    </p>
                </div>
            </div>

            <div className="detail-bottom">
                {ingredients.length > 0 && (
                    <IngredientList
                        ingredients={ingredients}
                        removed={removedIngredients}
                        choices={selectedChoices}
                        onToggle={toggleIngredient}
                        onChoose={chooseOption}
                    />
                )}

                <div className="detail-order">
                    <div className="quantity-stepper">
                        <button
                            type="button"
                            onClick={() => setQuantity(q => Math.max(1, q - 1))}
                            aria-label="One less"
                        >
                            −
                        </button>
                        <span>{quantity}</span>
                        <button
                            type="button"
                            onClick={() => setQuantity(q => q + 1)}
                            aria-label="One more"
                        >
                            +
                        </button>
                    </div>

                    <button
                        type="button"
                        onClick={handleAddToCart}
                        className="add-to-cart-button"
                        aria-label="Add to cart"
                    >
                        {justAdded ? "Added ✓" : (
                            <>
                                +
                                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="9" cy="20" r="1.5" />
                                    <circle cx="18" cy="20" r="1.5" />
                                    <path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h9.6a1 1 0 0 0 1-.8L21 7H6" />
                                </svg>
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
