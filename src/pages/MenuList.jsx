import menuItems from "../FakeMenuData/FakeMenuItems.js";
import MenuItemCard from "../components/MenuItemCard";
import "../styles/MenuList.css";

export default function MenuList() {
    return (
        <div className="menu-list">
            <h1>Our Menu</h1>
            <div className="menu-grid">
                {menuItems.map(item => (
                    <MenuItemCard key={item.id} item={item} />
                ))}
            </div>
        </div>
    );
}