import RecipeList from "../components/RecipeList";
import SectionTitle from "../components/SectionTitle";

function Favorites({ recipes, onToggleFavorite }) {
  return (
    <>
      <div className="container">
        <SectionTitle
          title="Favorite Recipes"
          subtitle="Recipes you marked as favorites"
        />

        {recipes.length > 0 ? (
          <RecipeList
            recipes={recipes}
            onToggleFavorite={onToggleFavorite}
          />
        ) : (
          <div className="empty-state">
            <p>You do not have favorite recipes yet.</p>
          </div>
        )}
      </div>
    </>
  );
}

export default Favorites;