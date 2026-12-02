import { useNavigate } from "react-router-dom"; //AI zei dat ik dit moest doen voor de routing, als iemand iets beters heeft, go ahead
import "../styles/MenuItemCard.css";
import { getImageUrl } from "../api/menuApi";

export default function MenuItemCard({ item, categoryId }) {
    const navigate = useNavigate();
    const imageUrl = getImageUrl(item);

    const handleClick = () => {
        // Remember the category so the back button can return to it
        navigate(`/menu/${item.id}`, { state: { categoryId } });
    };

    return (
        <div className="menu-card" onClick={handleClick}>
            <div className="menu-card__body">
                {imageUrl ? (
                    <img src={imageUrl} alt={item.name} className="menu-card__image" />
                ) : (
                    <div className="menu-card__image menu-card__placeholder" aria-hidden="true">
                        {item.name.charAt(0)}
                    </div>
                )}
                <p className="menu-card__desc">{item.description}</p>
            </div>
            <div className="menu-card__footer">
                <h3 className="menu-card__title">{item.name}</h3>
                <span className="menu-card__price">€{Number(item.price).toFixed(2)}</span>
            </div>
        </div>
    );
}
