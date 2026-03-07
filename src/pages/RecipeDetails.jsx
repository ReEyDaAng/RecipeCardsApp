import { Link, useParams } from "react-router-dom";
import "../styles/RecipeDetails.css";

function RecipeDetails({ recipes }) {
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
            <span className="recipe-badge">{recipe.category}</span>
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
              <h4>Category</h4>
              <p>{recipe.category}</p>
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

          <Link to="/recipes" className="back-button">
            Back to recipes
          </Link>
        </section>
      </div>
    </>
  );
}

export default RecipeDetails;