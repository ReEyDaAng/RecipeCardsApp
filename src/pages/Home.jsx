import RecipeList from "../components/RecipeList";
import SectionTitle from "../components/SectionTitle";

function Home({ recipes }) {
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

        <RecipeList recipes={popularRecipes} />
      </div>
    </>
  );
}

export default Home;