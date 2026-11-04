import FakeMenuItems from "../FakeMenuData/FakeMenuItems.js";

const API_URL = "http://localhost:8080";

// Set VITE_USE_FAKE_DATA=true in .env.local to work without the backend
const USE_FAKE_DATA = import.meta.env.VITE_USE_FAKE_DATA === "true";

export async function fetchAvailableItems() {
    if (USE_FAKE_DATA) {
        return FakeMenuItems;
    }

    const response = await fetch(`${API_URL}/api/V1/items/available`);

    if (!response.ok) {
        throw new Error("Failed to fetch menu items");
    }

    return response.json();
}

export async function fetchItem(id) {
    if (USE_FAKE_DATA) {
        const item = FakeMenuItems.find(i => String(i.id) === String(id));

        if (!item) {
            throw new Error("Item not found");
        }

        return item;
    }

    const response = await fetch(`${API_URL}/api/V1/items/${id}`);

    if (!response.ok) {
        throw new Error(
            response.status === 404
                ? "Item not found"
                : "Failed to fetch menu item"
        );
    }

    return response.json();
}

export function getImageUrl(item) {
    return USE_FAKE_DATA ? item.imageUrl : `${API_URL}${item.imageUrl}`;
}
