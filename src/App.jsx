import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import RecipeList from "./components/RecipeList";
import Footer from "./components/Footer";
import { recipes } from "./assets/recipes";
import "./styles/App.css";

function App() {
  return (
    <>
      <Header />
      <main>
        <FilterBar />
        <RecipeList recipes={recipes} />
      </main>
      <Footer />
    </>
  );
}

export default App;
