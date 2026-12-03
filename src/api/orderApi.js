// Orders go to the backend by default. Set VITE_ORDERS_API_URL=http://localhost:8081 in .env.local to use the mock server from restaurant-employee-front instead.
const ORDERS_API_URL = import.meta.env.VITE_ORDERS_API_URL ?? "http://localhost:8080";

export async function placeOrder(tableNumber, cartItems, total) {
    const order = {
        tableId: tableNumber,          // was: tableNumber,
        items: cartItems.map(item => ({
            itemId: item.id,
            quantity: item.quantity,
            choices: item.choices ?? {},
            removedIngredients: item.removedIngredients ?? []
        }))
    };
    // rest unchanged

    const response = await fetch(`${ORDERS_API_URL}/api/V1/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order)
    });

    if (!response.ok) {
        throw new Error("The order could not be sent");
    }

    return response.json();
}

// Returns null when the order no longer exists (e.g. the mock server restarted)
export async function fetchOrder(orderNumber) {
    const response = await fetch(`${ORDERS_API_URL}/api/V1/orders/${orderNumber}`);

    if (response.status === 404) {
        return null;
    }
    if (!response.ok) {
        throw new Error("Failed to fetch order");
    }

    const data = await response.json();
    return data.body;
}
