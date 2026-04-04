import { Link } from "react-router-dom";
import FavoriteButton from "./FavoriteButton";
import { Card, Button, Badge } from "./ui";
import "../styles/RecipeCard.css";

function RecipeCard({ recipe, onToggleFavorite }) {
  return (
    <Card hoverable className={recipe.isFavorite ? "favorite-card" : ""}>
      <div className="recipe-card-top">
        <h3>{recipe.title}</h3>

        <FavoriteButton
          isFavorite={recipe.isFavorite}
          onClick={() => onToggleFavorite(recipe.id)}
        />
      </div>

      <Card.Body>
        <p className="recipe-description">{recipe.description}</p>

        <p>
          <strong>Cooking time:</strong> {recipe.cookingTime}
        </p>
        <p>
          <strong>Difficulty:</strong>{" "}
          <Badge variant={recipe.difficulty === "Easy" ? "success" : recipe.difficulty === "Hard" ? "danger" : "warning"}>
            {recipe.difficulty}
          </Badge>
        </p>
        <p>
          <strong>Category:</strong>{" "}
          <Badge variant="primary">{recipe.category}</Badge>
        </p>

        <div className="ingredients">
          <strong>Ingredients:</strong>
          <ul>
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
        </div>
      </Card.Body>

      <Card.Footer>
        <Link to={`/recipes/${recipe.id}`}>
          <Button variant="primary" size="sm">
            View Recipe
          </Button>
        </Link>
      </Card.Footer>
    </Card>
  );
}

export default RecipeCard;