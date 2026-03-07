import Header from "./components/Header";
import Footer from "./components/Footer";
import { recipes } from "./assets/recipes";
import "./styles/App.css";

import Home from "./pages/Home";
import Recipes from "./pages/Recipes";
import About from "./pages/About";
import RecipeDetails from "./pages/RecipeDetails";

import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Header />
      <main className="page-content">
        <Routes>
          <Route path="/" element={<Home recipes={recipes} />} />
          <Route path="/recipes" element={<Recipes recipes={recipes} />} />
          <Route path="/about" element={<About />} />
          <Route
            path="/recipes/:id"
            element={<RecipeDetails recipes={recipes} />}
          />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
