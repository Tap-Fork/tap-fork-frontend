import "../styles/IngredientList.css";

function ToggleMark({ active, label, onClick }) {
    return (
        <button
            type="button"
            className={`ingredient-toggle ${active ? "is-on" : "is-off"}`}
            onClick={onClick}
            aria-pressed={active}
            aria-label={label}
        >
            {active ? "✓" : "✕"}
        </button>
    );
}

// removed: names of ingredients the guest left out
// choices: { groupName: chosenOption } for ingredients with options
export default function IngredientList({ ingredients, removed, choices, onToggle, onChoose }) {
    return (
        <ul className="ingredient-list">
            {ingredients.map(ingredient => {
                if (typeof ingredient === "object") {
                    return (
                        <li key={ingredient.name} className="ingredient-group">
                            <span className="ingredient-group__name">{ingredient.name}</span>
                            <ul className="ingredient-list ingredient-list--nested">
                                {ingredient.options.map(option => {
                                    const chosen = choices[ingredient.name] === option;

                                    return (
                                        <li key={option} className="ingredient">
                                            <ToggleMark
                                                active={chosen}
                                                label={`Choose ${option}`}
                                                onClick={() => onChoose(ingredient.name, option)}
                                            />
                                            <span className={chosen ? "" : "ingredient--off"}>{option}</span>
                                        </li>
                                    );
                                })}
                            </ul>
                        </li>
                    );
                }

                const included = !removed.includes(ingredient);

                return (
                    <li key={ingredient} className="ingredient">
                        <ToggleMark
                            active={included}
                            label={included ? `Leave out ${ingredient}` : `Add ${ingredient} back`}
                            onClick={() => onToggle(ingredient)}
                        />
                        <span className={included ? "" : "ingredient--off"}>{ingredient}</span>
                    </li>
                );
            })}
        </ul>
    );
}
