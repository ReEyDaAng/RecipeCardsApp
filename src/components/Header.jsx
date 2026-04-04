import { Link, NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import "../styles/Header.css";

function Header({ favoriteCount }) {
  const { theme, toggleTheme } = useTheme();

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
            <NavLink to="/ui-kit">UI Kit</NavLink>
            <button className="theme-toggle" onClick={toggleTheme}>
              {theme === "light" ? "Dark" : "Light"}
            </button>
          </nav>
        </div>
      </header>
    </>
  );
}

export default Header;