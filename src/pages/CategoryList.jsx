import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import categories, { isInCategory } from "../data/categories";
import { fetchAvailableItems, getImageUrl } from "../api/menuApi";
import "../styles/CategoryList.css";

export default function CategoryList() {
    const [menuItems, setMenuItems] = useState([]);

    useEffect(() => {
        fetchAvailableItems()
            .then(setMenuItems)
            .catch(() => setMenuItems([]));
    }, []);

    return (
        <div className="category-list">
            <h1>Our Menu</h1>
            <div className="category-grid">
                {categories.map(category => {
                    const coverItem = menuItems.find(item => isInCategory(item, category));

                    return (
                        <Link
                            key={category.id}
                            to={`/category/${category.id}`}
                            className="category-card"
                        >
                            {coverItem?.imageUrl ? (
                                <img
                                    src={getImageUrl(coverItem)}
                                    alt=""
                                    className="category-card__image"
                                />
                            ) : (
                                <div className="category-card__image category-card__placeholder">
                                    {category.name.charAt(0)}
                                </div>
                            )}
                            <span className="category-card__name">{category.name}</span>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
