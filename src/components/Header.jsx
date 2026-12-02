import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/Header.css";
import { getTableNumber } from "../config";
import HelpGuide from "./HelpGuide";

// Where the back button leads from each page (null = nowhere, we're home)
function getParent(pathname, state) {
    if (pathname === "/") {
        return null;
    }

    if (pathname.startsWith("/menu/") && state?.categoryId) {
        return { path: `/category/${state.categoryId}` };
    }

    if (pathname === "/cart" && state?.from) {
        return { path: state.from, state: state.fromState };
    }

    return { path: "/" };
}

export default function Header() {
    const navigate = useNavigate();
    const { pathname, state } = useLocation();
    const parent = getParent(pathname, state);
    // Read on every render: the header re-renders on each page change, after /table/:n has set it
    const tableNumber = getTableNumber();
    const [helpOpen, setHelpOpen] = useState(false);

    return (
        <header className="header">

            <button
                type="button"
                className="header__icon-button"
                onClick={() => navigate(parent.path, { state: parent.state })}
                disabled={!parent}
                aria-label="Go back"
            >
                <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 7l-5 5 5 5M7 12h10" />
                </svg>
            </button>

            <div className="header__table" aria-label={tableNumber ? `Table ${tableNumber}` : "No table yet"}>
                {tableNumber ?? "?"}
            </div>


            <button
                type="button"
                className="header__icon-button header__help"
                onClick={() => setHelpOpen(true)}
                aria-label="How to order"
            >
                ?
            </button>

            <HelpGuide open={helpOpen} onClose={() => setHelpOpen(false)} />
        </header>
    );
}
