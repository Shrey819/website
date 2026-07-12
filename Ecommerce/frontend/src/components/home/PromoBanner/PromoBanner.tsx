import { Link } from "react-router-dom";
import { UI_IDS } from "../../../constants/identifiers";

const PromoBanner = () => {
  return (
    <section id={UI_IDS.promoBanner} className="promo-banner" aria-labelledby="promo-banner-title">
      <div>
        <span className="section-kicker">Bulk-order support</span>
        <h2 id="promo-banner-title">Planning maintenance shutdowns or panel builds?</h2>
        <p>Send your automation parts list for availability checks, alternates, and volume pricing support.</p>
      </div>
      <Link to="/contact" className="button button--light">
        Contact Sales
      </Link>
    </section>
  );
};

export default PromoBanner;



