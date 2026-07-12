import { brands } from "../../../data/brands";
import { UI_IDS } from "../../../constants/identifiers";

const BrandsSection = () => {
  return (
    <section id={UI_IDS.brandsSection} className="home-section" aria-labelledby="brands-section-title">
      <div className="section-heading">
        <span className="section-kicker">Popular brands</span>
        <h2 id="brands-section-title">Automation brands customers request</h2>
      </div>
      <div className="brand-grid">
        {brands.map((brand) => (
          <div className="brand-tile" key={brand.id} aria-label={`${brand.name} text logo placeholder`}>
            {brand.name}
          </div>
        ))}
      </div>
    </section>
  );
};

export default BrandsSection;



