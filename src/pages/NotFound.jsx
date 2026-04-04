import { Link } from "react-router-dom";
import "../styles/NotFound.css";

function NotFound() {
  return (
    <div className="container">
      <section className="not-found-page">
        <h1 className="not-found-code">404</h1>
        <h2>Page Not Found</h2>
        <p>The page you are looking for does not exist or has been moved.</p>
        <Link to="/" className="not-found-button">
          Go to Home
        </Link>
      </section>
    </div>
  );
}

export default NotFound;
