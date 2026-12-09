import { createContext, useState } from "react";

const CartContext = createContext(null);
export default CartContext;

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([]);

    // The same dish with different ingredients becomes its own cart line,
    // so lines are identified by cartKey instead of the item id
    function addToCart(item, { quantity = 1, removedIngredients = [], choices = {} } = {}) {
        const cartKey = [
            item.id,
            JSON.stringify(Object.entries(choices).sort()),
            JSON.stringify([...removedIngredients].sort())
        ].join("|");

        setCartItems(currentItems => {
            const existingItem = currentItems.find(
                cartItem => cartItem.cartKey === cartKey
            );

            if (existingItem) {
                return currentItems.map(cartItem =>
                    cartItem.cartKey === cartKey
                        ? {
                            ...cartItem,
                            quantity: cartItem.quantity + quantity
                        }
                        : cartItem
                );
            }

            return [
                ...currentItems,
                { ...item, cartKey, quantity, removedIngredients, choices }
            ];
        });
    }

    function removeFromCart(cartKey) {
        setCartItems(currentItems =>
            currentItems.filter(item => item.cartKey !== cartKey)
        );
    }

    function updateQuantity(cartKey, quantity) {
        if (quantity < 1) {
            removeFromCart(cartKey);
            return;
        }

        setCartItems(currentItems =>
            currentItems.map(item =>
                item.cartKey === cartKey
                    ? { ...item, quantity }
                    : item
            )
        );
    }

    function clearCart() {
        setCartItems([]);
    }

    const totalPrice = cartItems.reduce(
        (total, item) =>
            total + Number(item.price) * item.quantity,
        0
    );

    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            totalPrice,
            totalItems
        }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart must be used inside CartProvider");
    }

    return context;
}