import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import { ThemeProvider } from "./context/ThemeContext";
import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Recipes from "./pages/Recipes";
import About from "./pages/About";
import RecipeDetails from "./pages/RecipeDetails";
import Favorites from "./pages/Favorites";
import AddRecipePage from "./pages/AddRecipePage";

import NotFound from "./pages/NotFound";
import UiKit from "./pages/UiKit";
import { initialRecipes } from "./assets/recipes";
import "./styles/App.css";

const STORAGE_KEY = "recipe-cards-data";

function App() {
  const [recipes, setRecipes] = useState(() => {
    const saved = localStorage.getItem("recipe-cards-data");

    if (saved) {
      return JSON.parse(saved);
    }

    return initialRecipes;
  });

  useEffect(() => {
    try {
      const savedRecipes = localStorage.getItem(STORAGE_KEY);

      if (savedRecipes) {
        const parsedRecipes = JSON.parse(savedRecipes);

        if (Array.isArray(parsedRecipes)) {
          setRecipes(parsedRecipes);
        }
      }
    } catch (error) {
      console.error("Failed to load recipes from localStorage:", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
    } catch (error) {
      console.error("Failed to save recipes to localStorage:", error);
    }
  }, [recipes]);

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
    <ThemeProvider>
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
          <Route path="/ui-kit" element={<UiKit />} />

          <Route
            path="/recipes/:id"
            element={
              <RecipeDetails
                recipes={recipes}
                onToggleFavorite={toggleFavorite}
              />
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </ThemeProvider>
  );
}

export default App;