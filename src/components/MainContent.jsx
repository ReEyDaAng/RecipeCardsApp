import SectionTitle from "./SectionTitle";
import RecipeList from "./RecipeList";
import "../styles/MainContent.css";

function MainContent({ title, subtitle, recipes }) {
  return (
    <>
      <section className="main-content" id="recipes">
        <div className="container">
          <SectionTitle title={title} subtitle={subtitle} />
          <RecipeList recipes={recipes} />
        </div>
      </section>
    </>
  );
}

export default MainContent;