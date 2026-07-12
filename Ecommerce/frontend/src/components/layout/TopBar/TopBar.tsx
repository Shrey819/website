import { Link } from "react-router-dom";
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";

const TopBar = () => {
  return (
    <section className="top-bar" aria-label="Store contact information">
      <div className="layout-container top-bar__inner">
        <p className="top-bar__welcome">Welcome to our Automation Parts Store</p>
        <div className="top-bar__contacts">
          <a href="tel:+10000000000" aria-label="Call placeholder contact phone">
            <FaPhoneAlt aria-hidden="true" />
            <span>+1 (000) 000-0000</span>
            <span className="placeholder-label">Placeholder</span>
          </a>
          <a href="mailto:sales@example.com" aria-label="Email placeholder sales contact">
            <FaEnvelope aria-hidden="true" />
            <span>sales@example.com</span>
            <span className="placeholder-label">Placeholder</span>
          </a>
          <Link to="/orders">Track Order</Link>
        </div>
      </div>
    </section>
  );
};

export default TopBar;

