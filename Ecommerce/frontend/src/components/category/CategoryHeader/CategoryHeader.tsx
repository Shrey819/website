import type { Category } from "../../../types/category";
import { UI_IDS } from "../../../constants/identifiers";

type CategoryHeaderProps = {
  category: Category;
  productCount: number;
};

const CategoryHeader = ({ category, productCount }: CategoryHeaderProps) => {
  return (
    <section id={UI_IDS.categoryHeader} className="category-header" aria-labelledby="category-title">
      <div className="category-header__content">
        <span className="section-kicker">Automation category</span>
        <h1 id="category-title">{category.name}</h1>
        <p>{category.description}</p>
        <strong>{productCount.toLocaleString()} matching products</strong>
      </div>
      <div className="category-header__visual" aria-label={`${category.name} visual placeholder`}>
        <span>{category.image}</span>
      </div>
    </section>
  );
};

export default CategoryHeader;



