import { useEffect, useRef } from "react";
import "../styles/HelpGuide.css";

const CartIcon = () => (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="9" cy="20" r="1.5" />
        <circle cx="18" cy="20" r="1.5" />
        <path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h9.6a1 1 0 0 0 1-.8L21 7H6" />
    </svg>
);

const STEPS = [
    {
        title: "Choose your dish",
        text: "Pick a category, then tap a dish to see its photo, price and description.",
        visual: <span className="help-visual help-visual--card">Main dishes</span>
    },
    {
        title: "Pick your ingredients",
        text: "Have an allergy or don't like something? Tap an ingredient to leave it out. Where there's a choice, like the bun, tap the one you want.",
        visual: (
            <span className="help-visual help-visual--toggles">
                <span className="help-toggle is-on">✓</span>
                <span className="help-toggle is-off">✕</span>
            </span>
        )
    },
    {
        title: "Send your order",
        text: "Choose how many, tap the green cart button, then open your cart at the bottom right and press Order.",
        visual: (
            <span className="help-visual help-visual--cart">
                +<CartIcon />
            </span>
        )
    },
    {
        title: "Enjoy your food!",
        text: "The kitchen gets your order straight away. Sit back, we'll bring it to your table.",
        visual: <span className="help-visual help-visual--enjoy" aria-hidden="true">🍽️</span>
    }
];

export default function HelpGuide({ open, onClose }) {
    const dialogRef = useRef(null);

    // The native dialog handles focus and the Escape key for us
    useEffect(() => {
        const dialog = dialogRef.current;

        if (open && !dialog.open) {
            dialog.showModal();
        } else if (!open && dialog.open) {
            dialog.close();
        }
    }, [open]);

    function handleBackdropClick(event) {
        if (event.target === dialogRef.current) {
            onClose();
        }
    }

    return (
        <dialog
            ref={dialogRef}
            className="help-guide"
            onClose={onClose}
            onClick={handleBackdropClick}
            aria-labelledby="help-guide-title"
        >
            <div className="help-guide__content">
                <h2 id="help-guide-title" className="help-guide__title">How to order</h2>

                <ol className="help-steps">
                    {STEPS.map((step, index) => (
                        <li key={step.title} className="help-step">
                            <span className="help-step__number">{index + 1}</span>
                            <div className="help-step__body">
                                <h3>{step.title}</h3>
                                <p>{step.text}</p>
                            </div>
                            {step.visual}
                        </li>
                    ))}
                </ol>

                <button type="button" className="help-guide__close" onClick={onClose}>
                    Got it
                </button>
            </div>
        </dialog>
    );
}
