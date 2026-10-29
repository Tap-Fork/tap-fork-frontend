import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([]);

    function addToCart(item) {
        console.log("Adding item:", item);

        setCartItems(currentItems => {
            console.log("Current cart:", currentItems);

            const existingItem = currentItems.find(
                cartItem => cartItem.id === item.id
            );

            if (existingItem) {
                return currentItems.map(cartItem =>
                    cartItem.id === item.id
                        ? {
                            ...cartItem,
                            quantity: cartItem.quantity + 1
                        }
                        : cartItem
                );
            }

            return [...currentItems, { ...item, quantity: 1 }];
        });
    }

    function removeFromCart(id) {
        setCartItems(currentItems =>
            currentItems.filter(item => item.id !== id)
        );
    }

    function updateQuantity(id, quantity) {
        if (quantity < 1) {
            removeFromCart(id);
            return;
        }

        setCartItems(currentItems =>
            currentItems.map(item =>
                item.id === id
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