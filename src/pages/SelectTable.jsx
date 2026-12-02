import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getTableNumber, setTableNumber } from "../config";
import { useCart } from "../contexts/CartContext";

// Opened from a table's link (/table/13): remembers the table, then shows the menu
export default function SelectTable() {
    const { tableNumber } = useParams();
    const navigate = useNavigate();
    const { clearCart } = useCart();

    const number = Number(tableNumber);
    const valid = Number.isInteger(number) && number > 0;

    useEffect(() => {
        if (valid) {
            // A different table starts with an empty cart
            if (getTableNumber() !== number) {
                clearCart();
            }

            setTableNumber(number);
        }

        // An invalid link lands on the menu, which asks to scan the QR code
        navigate("/", { replace: true });
    }, [number, valid, clearCart, navigate]);

    return null;
}
