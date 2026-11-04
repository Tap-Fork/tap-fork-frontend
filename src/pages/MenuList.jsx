import { useEffect, useState } from "react";
import MenuItemCard from "../components/MenuItemCard";
import "../styles/MenuList.css";
import { Link, useParams } from "react-router-dom";
import { fetchAvailableItems } from "../api/menuApi";
import { getCategory, isInCategory } from "../data/categories";

export default function MenuList() {
    const { categoryId } = useParams();
    const category = getCategory(categoryId);

    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchMenuItems() {
            try {
                const data = await fetchAvailableItems();
                setMenuItems(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchMenuItems();
    }, []);

    if (!category) {
        return (
            <div className="menu-list">
                <h1>Category not found</h1>
                <Link to="/">← All categories</Link>
            </div>
        );
    }

    if (loading) {
        return <p>Loading menu...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    const categoryItems = menuItems.filter(item => isInCategory(item, category));

    return (
        <div className="menu-list">
            <h1>{category.name}</h1>
            {categoryItems.length === 0 ? (
                <p className="menu-list__empty">No dishes in this category yet.</p>
            ) : (
                <div className="menu-grid">
                    {categoryItems.map(item => (
                        <MenuItemCard key={item.id} item={item} categoryId={category.id} />
                    ))}
                </div>
            )}
        </div>
    );
}
