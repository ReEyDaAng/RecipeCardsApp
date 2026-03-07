import RecipeCard from "./RecipeCard";
import "../styles/RecipeList.css";

function RecipeList({ recipes }) {
  return (
    <>
      <section className="recipe-list-section" id="recipes">
        <div className="container">
          <h2 className="section-title">Popular Recipes</h2>
          <div className="recipe-list">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default RecipeList;
