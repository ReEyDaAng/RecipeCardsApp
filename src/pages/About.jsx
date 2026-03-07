import "../styles/About.css";

function About() {
  return (
    <>
      <div className="container">
        <section className="about-page">
          <h2>About Recipe Cards App</h2>

          <p>
            Recipe Cards App is a simple educational React project created to
            demonstrate component-based application structure.
          </p>

          <p>
            The application shows how data can be passed from a parent component
            to nested child components using props and how local state can be
            updated with the useState hook.
          </p>

          <p>
            Users can browse recipes, open details pages, and add or remove
            recipes from favorites. The interface updates reactively after each
            action.
          </p>

          <div className="about-box">
            <h3>Main features</h3>
            <ul>
              <li>Home page with selected recipes</li>
              <li>Separate page with all recipes</li>
              <li>Favorites page</li>
              <li>Recipe details page</li>
              <li>Reusable React components</li>
              <li>Reactive UI updates with useState</li>
            </ul>
          </div>

          <div className="about-box">
            <h3>Technologies used</h3>
            <ul>
              <li>React</li>
              <li>React Router DOM</li>
              <li>JSX</li>
              <li>CSS</li>
              <li>useState</li>
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}

export default About;