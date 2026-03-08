import { useState } from "react";
import RecipeList from "../components/RecipeList";
import SectionTitle from "../components/SectionTitle";
import "../styles/RecipesPage.css";

function Recipes({ recipes, onToggleFavorite }) {

  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Breakfast",
    "Lunch",
    "Dinner",
    "Dessert"
  ];

  const filteredRecipes =
    selectedCategory === "All"
      ? recipes
      : recipes.filter(
          (recipe) => recipe.category === selectedCategory
        );

  return (
    <>
      <div className="container recipes-page">

        <SectionTitle
          title="All Recipes"
          subtitle="Filter recipes by category"
        />

        <div className="filter-buttons">
          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category
                  ? "filter-button active"
                  : "filter-button"
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredRecipes.length > 0 ? (
          <RecipeList
            recipes={filteredRecipes}
            onToggleFavorite={onToggleFavorite}
          />
        ) : (
          <div className="empty-state">
            <p>No recipes found in this category.</p>
          </div>
        )}

      </div>
    </>
  );
}

export default Recipes;