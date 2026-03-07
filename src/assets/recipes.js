import { useState } from "react";

export const [recipes, setRecipes] = useState([
  {
    id: 1,
    title: "Spaghetti Carbonara",
    ingredients: ["Spaghetti", "Eggs", "Parmesan", "Bacon"],
    cookingTime: "25 min",
    difficulty: "Medium",
    category: "Dinner"
  },
  {
    id: 2,
    title: "Pancakes",
    ingredients: ["Flour", "Milk", "Eggs", "Sugar"],
    cookingTime: "20 min",
    difficulty: "Easy",
    category: "Breakfast"
  },
  {
    id: 3,
    title: "Caesar Salad",
    ingredients: ["Chicken", "Lettuce", "Croutons", "Parmesan"],
    cookingTime: "15 min",
    difficulty: "Easy",
    category: "Lunch"
  },
  {
    id: 4,
    title: "Chocolate Cake",
    ingredients: ["Flour", "Cocoa", "Eggs", "Butter"],
    cookingTime: "50 min",
    difficulty: "Hard",
    category: "Dessert"
  }
]);
