import AddRecipeForm from "../components/AddRecipeForm";
import SectionTitle from "../components/SectionTitle";

function AddRecipePage({ onAddRecipe }) {
  return (
    <>
      <div className="container">
        <SectionTitle
          title="Add New Recipe"
          subtitle="Create a new recipe and add it to the collection"
        />

        <AddRecipeForm onAddRecipe={onAddRecipe} />
      </div>
    </>
  );
}

export default AddRecipePage;