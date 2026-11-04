// Orders go to the backend by default. Set VITE_ORDERS_API_URL=http://localhost:8081 in .env.local to use the mock server from restaurant-employee-front instead.
const ORDERS_API_URL = import.meta.env.VITE_ORDERS_API_URL ?? "http://localhost:8080";

export async function placeOrder(tableNumber, cartItems, total) {
    const order = {
        tableNumber,
        total,
        items: cartItems.map(item => ({
            itemId: item.id,
            name: item.name,
            price: Number(item.price),
            quantity: item.quantity,
            choices: item.choices ?? {},
            removedIngredients: item.removedIngredients ?? []
        }))
    };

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
export async function fetchOrder(id) {
    const response = await fetch(`${ORDERS_API_URL}/api/V1/orders/${id}`);

    if (response.status === 404) {
        return null;
    }

    if (!response.ok) {
        throw new Error("Failed to fetch order");
    }

    return response.json();
}
