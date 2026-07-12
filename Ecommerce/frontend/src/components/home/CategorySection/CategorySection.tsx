import { Link } from "react-router-dom";
import { categories } from "../../../data/categories";
import { UI_IDS } from "../../../constants/identifiers";

const CategorySection = () => {
  return (
    <section id={UI_IDS.homeCategories} className="home-section" aria-labelledby="category-section-title">
      <div className="section-heading">
        <span className="section-kicker">Main categories</span>
        <h2 id="category-section-title">Shop by automation product family</h2>
      </div>
      <div className="category-grid">
        {categories.map((category) => (
          <Link className="category-card" to={`/category/${category.slug}`} key={category.id}>
            <div className="category-card__visual" aria-hidden="true">
              {category.image}
            </div>
            <div>
              <h3>{category.name}</h3>
              <p>{category.description}</p>
              <span>{category.productCount.toLocaleString()} products placeholder</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategorySection;



