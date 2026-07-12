import { products } from "../../../data/products";
import ProductCard from "../../product/ProductCard";
import ProductGrid from "../../product/ProductGrid";
import { UI_IDS } from "../../../constants/identifiers";

const FeaturedProducts = () => {
  const featuredProducts = products.filter((product) => product.featured).slice(0, 8);

  return (
    <section id={UI_IDS.featuredProducts} className="home-section" aria-labelledby="featured-products-title">
      <div className="section-heading section-heading--split">
        <div>
          <span className="section-kicker">Featured stock</span>
          <h2 id="featured-products-title">Popular automation parts</h2>
        </div>
        <p>Typed mock products for the future 1,500-2,000 item catalog.</p>
      </div>
      <ProductGrid>
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ProductGrid>
    </section>
  );
};

export default FeaturedProducts;



