import RecipeList from "../components/RecipeList";
import SectionTitle from "../components/SectionTitle";
import "../styles/RecipesPage.css";

function Recipes({ recipes }) {

  return (
    <>
      <div className="container recipes-page">
        <SectionTitle
          title="All Recipes"
          subtitle="Complete list of available recipes"
        />

        <RecipeList recipes={recipes} />
      </div>
    </>
  );
}

export default Recipes;