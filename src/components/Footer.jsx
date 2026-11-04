import { Link, useLocation } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import "../styles/Footer.css";

export default function Footer() {
    const { totalItems, totalPrice } = useCart();
    const location = useLocation();

    // Opening the cart remembers the current page, so back returns to it
    const cartState = location.pathname === "/cart"
        ? location.state
        : { from: location.pathname, fromState: location.state };

    return (
        <footer className="footer">
            <Link
                to="/cart"
                state={cartState}
                className="footer__cart"
                aria-label={`Cart, ${totalItems} items`}
            >
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="20" r="1.5" />
                    <circle cx="18" cy="20" r="1.5" />
                    <path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h9.6a1 1 0 0 0 1-.8L21 7H6" />
                </svg>
                <span className="footer__total">
                    : {totalItems > 0 ? `€${totalPrice.toFixed(2)}` : "------"}
                </span>
            </Link>
        </footer>
    );
}
