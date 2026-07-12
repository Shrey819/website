import { Link } from "react-router-dom";
import { FaBolt, FaCogs, FaMicrochip } from "react-icons/fa";
import { UI_IDS } from "../../../constants/identifiers";

const HeroSection = () => {
  return (
    <section id={UI_IDS.homeHero} className="home-hero" aria-labelledby="home-hero-title">
      <div className="home-hero__content">
        <span className="section-kicker">Industrial automation supply</span>
        <h1 id="home-hero-title">Automation parts for reliable production lines</h1>
        <p>
          Source sensors, PLCs, drives, relays, and control-panel essentials from one responsive industrial storefront.
        </p>
        <div className="home-hero__actions">
          <Link to="/search" className="button button--primary button--large">
            Shop Products
          </Link>
          <Link to="/category/sensors" className="button button--ghost button--large">
            Browse Categories
          </Link>
        </div>
      </div>
      <div className="home-hero__visual" aria-label="Industrial automation visual placeholder">
        <div className="automation-panel">
          <span><FaMicrochip aria-hidden="true" /> PLC</span>
          <span><FaBolt aria-hidden="true" /> VFD</span>
          <span><FaCogs aria-hidden="true" /> I/O</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;



