import { useEffect, useState } from "react";
import ApiRecipeCard from "./ApiRecipeCard";
import SectionTitle from "./SectionTitle";
import "../styles/ApiList.css";

function ApiList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch("https://dummyjson.com/recipes?limit=10");

        if (!res.ok) {
          throw new Error(`Server error: ${res.status}`);
        }

        const data = await res.json();
        setItems(data.recipes);
      } catch (e) {
        setError(e.message || "Unknown error");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  return (
    <section className="api-list-section">
      <SectionTitle
        title="Recipes of the Day"
        subtitle="Recommended recipes loaded from DummyJSON API"
      />

      {loading && (
        <div className="api-loading">
          <div className="api-spinner"></div>
          <p>Loading recipes...</p>
        </div>
      )}

      {error && (
        <div className="api-error">
          <p>⚠️ Error: {error}</p>
        </div>
      )}

      {!loading && !error && (
        <div className="api-recipes-grid">
          {items.map((recipe) => (
            <ApiRecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </section>
  );
}

export default ApiList;
