import { useEffect, useState } from "react";
import MenuItemCard from "../components/MenuItemCard";
import "../styles/MenuList.css";
import { Link } from "react-router-dom";

export default function MenuList() {
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchMenuItems() {
            try {
                const response = await fetch("http://localhost:8080/api/V1/items/available");

                if (!response.ok) {
                    throw new Error("Failed to fetch menu items");
                }

                const data = await response.json();
                setMenuItems(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchMenuItems();
    }, []);

    if (loading) {
        return <p>Loading menu...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <div className="menu-list">
            <h1>Our Menu</h1>
            <div className="menu-grid">
                {menuItems.map(item => (
                    <MenuItemCard key={item.id} item={item} />
                ))}
            </div>
                <Link to="/cart" className="cart-link">
                    Go to Cart
                </Link>
        </div>
    );
}