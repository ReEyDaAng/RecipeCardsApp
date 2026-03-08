import { Link } from "react-router-dom";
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
            <Link to="/">Home</Link>
            <Link to="/recipes">Recipes</Link>
            <Link to="/recipes/new">Add Recipe</Link>
            <Link to="/favorites" className="favorites-link">
              Favorites
              <span className="favorites-count">{favoriteCount}</span>
            </Link>
            <Link to="/about">About</Link>
          </nav>
        </div>
      </header>
    </>
  );
}

export default Header;