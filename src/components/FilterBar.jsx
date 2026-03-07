import "../styles/FilterBar.css";

function FilterBar() {
  return (
    <>
      <section className="filter-bar" id="categories">
        <div className="container filter-content">
          <h2>Recipe Categories</h2>
          <div className="filter-buttons">
            <button>All</button>
            <button>Breakfast</button>
            <button>Lunch</button>
            <button>Dinner</button>
            <button>Dessert</button>
          </div>
        </div>
      </section>
    </>
  );
}

export default FilterBar;
