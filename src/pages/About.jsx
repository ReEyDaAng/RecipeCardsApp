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
            to nested child components using props.
          </p>

          <p>
            It also demonstrates page navigation with React Router and rendering
            repeating interface elements using the map() method.
          </p>

          <div className="about-box">
            <h3>Main features</h3>
            <ul>
              <li>Home page with selected recipes</li>
              <li>Separate page with all recipes</li>
              <li>Recipe details page</li>
              <li>About page with project information</li>
              <li>Reusable React components</li>
            </ul>
          </div>

          <div className="about-box">
            <h3>Technologies used</h3>
            <ul>
              <li>React</li>
              <li>React Router DOM</li>
              <li>JSX</li>
              <li>CSS</li>
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}

export default About;