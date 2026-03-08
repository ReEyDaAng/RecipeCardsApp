import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Recipes from "./pages/Recipes";
import About from "./pages/About";
import RecipeDetails from "./pages/RecipeDetails";
import Favorites from "./pages/Favorites";
import AddRecipePage from "./pages/AddRecipePage";

import { initialRecipes } from "./assets/recipes";
import "./styles/App.css";

function App() {
  const [recipes, setRecipes] = useState(initialRecipes);

  const toggleFavorite = (id) => {
    setRecipes((prevRecipes) =>
      prevRecipes.map((recipe) =>
        recipe.id === id
          ? { ...recipe, isFavorite: !recipe.isFavorite }
          : recipe
      )
    );
  };

  const addRecipe = (newRecipe) => {
    setRecipes((prevRecipes) => [...prevRecipes, newRecipe]);
  };

  const favoriteRecipes = recipes.filter((recipe) => recipe.isFavorite);
  const favoriteCount = favoriteRecipes.length;

  return (
    <>
      <Header favoriteCount={favoriteCount} />

      <main className="page-content">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                recipes={recipes}
                onToggleFavorite={toggleFavorite}
              />
            }
          />

          <Route
            path="/recipes"
            element={
              <Recipes
                recipes={recipes}
                onToggleFavorite={toggleFavorite}
              />
            }
          />

          <Route
            path="/recipes/new"
            element={<AddRecipePage onAddRecipe={addRecipe} />}
          />

          <Route
            path="/favorites"
            element={
              <Favorites
                recipes={favoriteRecipes}
                onToggleFavorite={toggleFavorite}
              />
            }
          />

          <Route path="/about" element={<About />} />

          <Route
            path="/recipes/:id"
            element={
              <RecipeDetails
                recipes={recipes}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;