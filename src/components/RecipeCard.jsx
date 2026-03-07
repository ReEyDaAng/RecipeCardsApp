import "../styles/RecipeCard.css";
import { Link } from "react-router-dom";

function RecipeCard({ recipe }) {
  return (
    <>
      <article className="recipe-card">
        <div className="recipe-card-content">
          <h3>{recipe.title}</h3>
          <p className="recipe-description">{recipe.description}</p>

          <p>
            <strong>Cooking time:</strong> {recipe.cookingTime}
          </p>
          <p>
            <strong>Difficulty:</strong> {recipe.difficulty}
          </p>
          <p>
            <strong>Category:</strong> {recipe.category}
          </p>

          <div className="ingredients">
            <strong>Ingredients:</strong>
            <ul>
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
              ))}
            </ul>
          </div>
        </div>

        <Link to={`/recipes/${recipe.id}`} className="recipe-button">
          View Recipe
        </Link>
      </article>
    </>
  );
}

export default RecipeCard;
