// Categories from the prototype. A menu item belongs to one when its
// `category` field matches the id or the name (case-insensitive).
const categories = [
    { id: "meal-deal", name: "Meal Deal" },
    { id: "main-dishes", name: "Main dishes" },
    { id: "finger-food", name: "Finger food" },
    { id: "vegetarian", name: "Vegetarian" },
    { id: "drinks", name: "Drinks" }
];

export function getCategory(id) {
    return categories.find(category => category.id === id);
}

export function isInCategory(item, category) {
    const value = typeof item.category === "object"
        ? item.category?.name
        : item.category;

    if (!value) {
        return false;
    }

    const normalized = String(value).toLowerCase();
    return normalized === category.id || normalized === category.name.toLowerCase();
}

export default categories;
