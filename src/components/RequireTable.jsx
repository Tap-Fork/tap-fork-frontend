import { Link } from "react-router-dom";
import { getTableNumber } from "../config";
import "../styles/RequireTable.css";

// Tables offered as quick links on the "no table" screen, for testing and demos
const DEMO_TABLES = [1, 2, 3, 4, 5, 6, 7, 8];

// Shows the page only when the guest came in through a table's link
export default function RequireTable({ children }) {
    if (getTableNumber() != null) {
        return children;
    }

    return (
        <div className="no-table">
            <h1>Welcome!</h1>
            <p>Scan the QR code on your table to see the menu and order.</p>

            <div className="no-table__demo">
                <p className="no-table__demo-label">For testing: open the menu as table</p>
                <div className="no-table__links">
                    {DEMO_TABLES.map(number => (
                        <Link key={number} to={`/table/${number}`}>{number}</Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
