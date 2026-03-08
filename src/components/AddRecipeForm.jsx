import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AddRecipeForm.css";

function AddRecipeForm({ onAddRecipe }) {
  const [title, setTitle] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();

    if (title.trim() === "") {
      setError("Recipe title cannot be empty.");
      return;
    }

    const newRecipe = {
      id: Date.now(),
      title: title.trim(),
      description: "New custom recipe added by the user.",
      cookingTime: "30 min",
      difficulty,
      category: "Custom",
      ingredients: ["Ingredient 1", "Ingredient 2"],
      instructions: "Add your custom instructions here.",
      isFavorite: false
    };

    onAddRecipe(newRecipe);

    setTitle("");
    setDifficulty("Easy");
    setError("");

    navigate("/recipes");
  };

  return (
    <section className="add-recipe-form-section">
      <h3>Add New Recipe</h3>

      <form className="add-recipe-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="recipe-title">Recipe title</label>
          <input
            id="recipe-title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Enter recipe title"
          />
        </div>

        <div className="form-group">
          <label htmlFor="recipe-difficulty">Difficulty</label>
          <select
            id="recipe-difficulty"
            value={difficulty}
            onChange={(event) => setDifficulty(event.target.value)}
          >
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="submit-button">
          Add Recipe
        </button>
      </form>
    </section>
  );
}

export default AddRecipeForm;