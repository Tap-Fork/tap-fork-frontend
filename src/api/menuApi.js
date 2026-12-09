import FakeMenuItems from "../FakeMenuData/FakeMenuItems.js";

const API_URL = import.meta.env.VITE_API_URL || "";

// Set VITE_USE_FAKE_DATA=true in .env.local to work without the backend
const USE_FAKE_DATA = import.meta.env.VITE_USE_FAKE_DATA === "true";

// Uses the backend's full item list (GET /items) and keeps the Visible ones, because
// GET /items/available and GET /items/{id} don't work reliably in the backend yet
export async function fetchAvailableItems() {
    if (USE_FAKE_DATA) {
        return FakeMenuItems;
    }

    const response = await fetch(`${API_URL}/api/V1/items`);

    if (!response.ok) {
        throw new Error("Failed to fetch menu items");
    }

    const items = await response.json();
    return items.filter(item => item.status === "Visible");
}

export async function fetchItem(id) {
    const items = await fetchAvailableItems();
    const item = items.find(i => String(i.id) === String(id));

    if (!item) {
        throw new Error("Item not found");
    }

    return item;
}

// Returns null when the dish has no photo (backend items don't have imageUrl yet)
export function getImageUrl(item) {
    if (!item.imageUrl) {
        return null;
    }

    return USE_FAKE_DATA ? item.imageUrl : `${API_URL}${item.imageUrl}`;
}
