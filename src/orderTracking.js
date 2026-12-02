// Remembers which orders this tablet sent, so it can tell the guest when one is ready.
// Kept in localStorage so a page refresh doesn't lose them.
const STORAGE_KEY = "trackedOrders";

export function getTrackedOrders() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
    } catch {
        return [];
    }
}

function saveTrackedOrders(orders) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    } catch {
        // Storage can be unavailable (private mode); tracking then only lasts until a refresh
    }
}

export function trackOrder(order) {
    saveTrackedOrders([
        ...getTrackedOrders(),
        {
            id: order.id,
            // Several tables can share one browser (tabs in a demo), so remember whose order it is
            tableNumber: order.tableNumber,
            items: order.items.map(item => ({ name: item.name, quantity: item.quantity })),
            notified: false
        }
    ]);
}

export function markNotified(id) {
    saveTrackedOrders(
        getTrackedOrders().map(order =>
            order.id === id ? { ...order, notified: true } : order
        )
    );
}

export function stopTracking(id) {
    saveTrackedOrders(getTrackedOrders().filter(order => order.id !== id));
}
