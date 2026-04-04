import { Link, NavLink } from "react-router-dom";
import "../styles/Header.css";

function Header({ favoriteCount }) {
  return (
    <>
      <header className="header">
        <div className="container header-container">
          <Link to="/" className="logo">
            Recipe Cards
          </Link>

          <nav className="nav">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/recipes" end>Recipes</NavLink>
            <NavLink to="/recipes/new">Add Recipe</NavLink>
            <NavLink to="/favorites" className={({ isActive }) =>
              `favorites-link${isActive ? " active" : ""}`
            }>
              Favorites
              <span className="favorites-count">{favoriteCount}</span>
            </NavLink>
            <NavLink to="/about">About</NavLink>
          </nav>
        </div>
      </header>
    </>
  );
}

export default Header;