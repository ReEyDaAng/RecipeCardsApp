import RecipeCard from "./RecipeCard";
import "../styles/RecipeList.css";

function RecipeList({ recipes, onToggleFavorite }) {
  return (
    <>
      <section className="recipe-list">
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </section>
    </>
  );
}

export default RecipeList;