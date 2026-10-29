import { useNavigate } from "react-router-dom"; //AI zei dat ik dit moest doen voor de routing, als iemand iets beters heeft, go ahead
import "../styles/MenuItemCard.css";

export default function MenuItemCard({ item }) {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/menu/${item.id}`);
    };

    return (
        <div className="menu-card" onClick={handleClick}>
            <img src={`http://localhost:8080${item.imageUrl}`} alt={item.name} className="menu-card__image" />
            <div className="menu-card__content">
                <h3 className="menu-card__title">{item.name}</h3>
                <p className="menu-card__price">${item.price.toFixed(2)}</p>
                <p className="menu-card__desc">{item.description}</p>
            </div>
        </div>
    );
}