import { Link } from "react-router-dom";
import FavoriteButton from "./FavoriteButton";
import "../styles/RecipeCard.css";

function RecipeCard({ recipe, onToggleFavorite }) {
  return (
    <>
      <article className={`recipe-card ${recipe.isFavorite ? "favorite-card" : ""}`}>
        <div className="recipe-card-top">
          <h3>{recipe.title}</h3>

          <FavoriteButton
            isFavorite={recipe.isFavorite}
            onClick={() => onToggleFavorite(recipe.id)}
          />
        </div>

        <div className="recipe-card-content">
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

        <div className="recipe-card-actions">
          <Link to={`/recipes/${recipe.id}`} className="recipe-button">
            View Recipe
          </Link>
        </div>
      </article>
    </>
  );
}

export default RecipeCard;