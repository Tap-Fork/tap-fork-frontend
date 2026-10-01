
import { useParams, Link } from "react-router-dom";
import menuItems from "../FakeMenuData/FakeMenuItems.js";
import "../styles/MenuDetail.css";

export default function MenuDetail() {
    const { id } = useParams();               // <-- grab the id from the URL
    const item = menuItems.find(i => i.id === id);

    // If you later switch to a real API you would fetch by `id` here.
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
            <Link to="/" className="back-link">← Back to menu</Link>
            <h2>{item.name}</h2>
            <img src={item.image} alt={item.name} className="detail-image" />
            <p className="detail-price">${item.price.toFixed(2)}</p>
            <p className="detail-description">{item.description}</p>
        </div>
    );
}