import { Link, useParams } from "react-router-dom";
import FavoriteButton from "../components/FavoriteButton";
import { Button } from "../components/ui";
import "../styles/RecipeDetails.css";

function RecipeDetails({ recipes, onToggleFavorite }) {
  const { id } = useParams();

  const recipe = recipes.find((item) => item.id === Number(id));

  if (!recipe) {
    return (
      <div className="container">
        <section className="recipe-details not-found">
          <h2>Recipe not found</h2>
          <p>The recipe you are looking for does not exist.</p>
          <Link to="/recipes" className="back-button">
            Back to recipes
          </Link>
        </section>
      </div>
    );
  }

  return (
    <>
      <div className="container">
        <section className="recipe-details">
          <div className="recipe-details-header">
            <div className="recipe-details-top-row">
              <span className="recipe-badge">{recipe.category}</span>

              <FavoriteButton
                isFavorite={recipe.isFavorite}
                onClick={() => onToggleFavorite(recipe.id)}
              />
            </div>

            <h2>{recipe.title}</h2>
            <p className="recipe-details-description">{recipe.description}</p>
          </div>

          <div className="recipe-meta">
            <div className="meta-card">
              <h4>Cooking time</h4>
              <p>{recipe.cookingTime}</p>
            </div>

            <div className="meta-card">
              <h4>Difficulty</h4>
              <p>{recipe.difficulty}</p>
            </div>

            <div className="meta-card">
              <h4>Status</h4>
              <p>{recipe.isFavorite ? "Favorite" : "Not favorite"}</p>
            </div>
          </div>

          <div className="recipe-details-grid">
            <div className="details-box">
              <h3>Ingredients</h3>
              <ul>
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
            </div>

            <div className="details-box">
              <h3>Instructions</h3>
              <p>{recipe.instructions}</p>
            </div>
          </div>

          <div className="recipe-details-actions">
            <Link to="/recipes">
              <Button variant="primary">Back to recipes</Button>
            </Link>

            <Link to="/favorites">
              <Button variant="secondary">Open favorites</Button>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}

export default RecipeDetails;