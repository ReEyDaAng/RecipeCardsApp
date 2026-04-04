import RecipeList from "../components/RecipeList";
import SectionTitle from "../components/SectionTitle";
import ApiList from "../components/ApiList";

function Home({ recipes, onToggleFavorite }) {
  const popularRecipes = recipes.slice(0, 3);

  return (
    <>
      <div className="container">
        <SectionTitle
          title="Recipe Collection"
          subtitle="A simple gallery of recipe cards built with React components"
        />

        <SectionTitle
          title="Popular Recipes"
          subtitle="Three selected recipes from the collection"
        />

        <RecipeList
          recipes={popularRecipes}
          onToggleFavorite={onToggleFavorite}
        />

        <ApiList />
      </div>
    </>
  );
}

export default Home;