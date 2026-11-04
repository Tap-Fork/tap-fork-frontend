// Same shape as the backend items, used when VITE_USE_FAKE_DATA=true
import burgerImg from "./images/burger.jpg";
import pizzaImg  from "./images/pizza.jpg";
import saladImg  from "./images/salad.jpg";

// An ingredient is either a name the guest can leave out, or a group ({ name, options }) where the guest picks one option
const FakeMenuItems = [
    {
        id: "1",
        name: "Classic Cheeseburger",
        price: 9.99,
        category: "main-dishes",
        imageUrl: burgerImg,
        description:
            "Juicy beef patty, melted cheddar, lettuce, tomato, pickles & secret sauce.",
        ingredients: [
            { name: "Bun", options: ["Brioche", "Sesame", "Gluten-free"] },
            "Beef patty",
            "Cheddar",
            "Lettuce",
            "Tomato",
            "Pickles",
            "Red onion",
            "Secret sauce"
        ]
    },
    {
        id: "2",
        name: "Margherita Pizza",
        price: 12.5,
        category: "vegetarian",
        imageUrl: pizzaImg,
        description:
            "Thin‑crust pizza topped with fresh mozzarella, basil, and San Marzano tomatoes.",
        ingredients: [
            { name: "Crust", options: ["Thin", "Thick", "Gluten-free"] },
            "San Marzano tomato sauce",
            "Fresh mozzarella",
            "Basil",
            "Olive oil",
            "Oregano"
        ]
    },
    {
        id: "3",
        name: "Caesar Salad",
        price: 7.75,
        category: "vegetarian",
        imageUrl: saladImg,
        description:
            "Crisp romaine, parmesan, croutons, and creamy Caesar dressing.",
        ingredients: [
            "Romaine lettuce",
            "Parmesan",
            "Croutons",
            "Caesar dressing",
            "Lemon",
            "Black pepper"
        ]
    }
];

export default FakeMenuItems;
