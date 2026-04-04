import "../styles/ApiRecipeCard.css";

function ApiRecipeCard({ recipe }) {
  return (
    <article className="api-recipe-card">
      <div className="api-recipe-card-header">
        <h3>{recipe.name}</h3>
        <span className="api-recipe-rating">⭐ {recipe.rating}</span>
      </div>

      <div className="api-recipe-card-content">
        <div className="api-recipe-meta">
          <span>🕐 {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min</span>
          <span>🍽️ {recipe.servings} servings</span>
          <span>📂 {recipe.cuisine}</span>
        </div>

        <div className="api-recipe-tags">
          {recipe.tags.map((tag) => (
            <span key={tag} className="api-recipe-tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="api-recipe-ingredients">
          <strong>Ingredients:</strong>
          <ul>
            {recipe.ingredients.slice(0, 4).map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
            {recipe.ingredients.length > 4 && (
              <li className="more-ingredients">
                +{recipe.ingredients.length - 4} more...
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="api-recipe-difficulty">
        <span
          className={`difficulty-badge difficulty-${recipe.difficulty.toLowerCase()}`}
        >
          {recipe.difficulty}
        </span>
      </div>
    </article>
  );
}

export default ApiRecipeCard;
