// Categories shown on the customer's home page. A menu item belongs to one when its
// `category` (backend: Food or Drink) or `subCategory` (backend: Burger, Pizza, Soda, ...)
// is in that category's `matches` list, ignoring case. The fake data uses the ids.
const categories = [
    { id: "Food", name: "Food", matches: ["food"] },
    { id: "main-dishes", name: "Main dishes", matches: ["main-dishes", "main dishes", "burger", "pizza"] },
    { id: "finger-food", name: "Finger food", matches: ["finger-food", "finger food"] },
    { id: "vegetarian", name: "Vegetarian", matches: ["vegetarian"] },
    { id: "drinks", name: "Drinks", matches: ["drinks", "drink", "soft-drinks", "soda"] }
];

export function getCategory(id) {
    return categories.find(category => category.id === id);
}

export function isInCategory(item, category) {
    const values = [item.category, item.subCategory]
        .map(value => (typeof value === "object" ? value?.name : value))
        .filter(Boolean)
        .map(value => String(value).toLowerCase());

    return values.some(value => category.matches.includes(value));
}

export default categories;
