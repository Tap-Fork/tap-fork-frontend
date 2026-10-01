
// di is like fucked, je kan beter de path gwn geven aan de items zelf, alleen het werkte niet
import burgerImg from "../assets/burger.jpg";
import pizzaImg  from "../assets/pizza.jpg";
import saladImg  from "../assets/salad.jpg";

const FakeMenuItems = [
    {
        id: "1",
        name: "Classic Cheeseburger",
        price: 9.99,
        image: burgerImg,
        description:
            "Juicy beef patty, melted cheddar, lettuce, tomato, pickles & secret sauce."
    },
    {
        id: "2",
        name: "Margherita Pizza",
        price: 12.5,
        image: pizzaImg,
        description:
            "Thin‑crust pizza topped with fresh mozzarella, basil, and San Marzano tomatoes."
    },
    {
        id: "3",
        name: "Caesar Salad",
        price: 7.75,
        image: saladImg,
        description:
            "Crisp romaine, parmesan, croutons, and creamy Caesar dressing."
    }
];

export default FakeMenuItems;