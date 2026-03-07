import "../styles/Header.css";

function Header() {
  return (
    <>
      <header className="header">
        <div className="container">
          <h1 className="logo">Recipe Cards</h1>
          <nav className="nav">
            <a href="#recipes">Recipes</a>
            <a href="#categories">Categories</a>
            <a href="#about">About</a>
          </nav>
        </div>
      </header>
    </>
  );
}

export default Header;
