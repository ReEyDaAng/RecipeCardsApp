import "../styles/RecipeCard.css";

function RecipeCard({ recipe }) {
  return (
    <>
      <article className="recipe-card">
        <h3>{recipe.title}</h3>
        <p><strong>Cooking time:</strong> {recipe.cookingTime}</p>
        <p><strong>Difficulty:</strong> {recipe.difficulty}</p>
        <p><strong>Category:</strong> {recipe.category}</p>

        <div className="ingredients">
          <strong>Ingredients:</strong>
          <ul>
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
        </div>

        <button className="recipe-button">View Recipe</button>
      </article>
    </>
  );
}

export default RecipeCard;
