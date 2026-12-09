// Orders go to the backend by default. Set VITE_ORDERS_API_URL=http://localhost:8081 in .env.local to use the mock server from restaurant-employee-front instead.
const ORDERS_API_URL = import.meta.env.VITE_ORDERS_API_URL ?? "http://localhost:8080";

// Stop looking after this many order numbers, in case something goes wrong
const MAX_ORDERS_PER_DAY = 500;

// Returns the order number, which is what GET /orders/{orderNumber} needs
export async function placeOrder(tableNumber, cartItems) {
    const order = {
        tableId: tableNumber,
        items: cartItems.map(item => ({
            itemId: item.id,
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

    const returnedId = await response.json();

    // The backend answers with its database id, not the order number. Order numbers
    // count up from 1 each day, so the newest one for this table is the order we just sent.
    return (await findLatestOrderNumber(tableNumber)) ?? returnedId;
}

async function findLatestOrderNumber(tableNumber) {
    let latest = null;

    for (let orderNumber = 1; orderNumber <= MAX_ORDERS_PER_DAY; orderNumber++) {
        const order = await fetchOrder(orderNumber);

        if (!order) {
            break;
        }

        // Use the number we asked for: the backend's OrderNumberFix branch stops sending it
        if (Number(order.tableId) === Number(tableNumber)) {
            latest = orderNumber;
        }
    }

    return latest;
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
