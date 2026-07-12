import { Link } from "react-router-dom";
import { FaFacebookF, FaLinkedinIn, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="layout-container site-footer__grid">
        <section className="site-footer__brand">
          <h2>Automation Parts Store</h2>
          <p>
            A professional marketplace for industrial automation spares, control components, sensors,
            drives, panels, and maintenance essentials.
          </p>
          <div className="site-footer__social" aria-label="Social media links">
            <a href="https://www.linkedin.com" aria-label="LinkedIn placeholder">
              <FaLinkedinIn aria-hidden="true" />
            </a>
            <a href="https://www.facebook.com" aria-label="Facebook placeholder">
              <FaFacebookF aria-hidden="true" />
            </a>
            <a href="https://www.twitter.com" aria-label="Twitter placeholder">
              <FaTwitter aria-hidden="true" />
            </a>
            <a href="https://www.youtube.com" aria-label="YouTube placeholder">
              <FaYoutube aria-hidden="true" />
            </a>
          </div>
        </section>

        <section>
          <h2>Useful Links</h2>
          <Link to="/">Home</Link>
          <Link to="/search">All Products</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
        </section>

        <section>
          <h2>Customer Service</h2>
          <Link to="/orders">Track Order</Link>
          <Link to="/profile">My Profile</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/cart">Cart</Link>
        </section>

        <section>
          <h2>Categories</h2>
          <Link to="/category/sensors">Sensors</Link>
          <Link to="/category/plcs">PLCs and Controllers</Link>
          <Link to="/category/drives">Drives and Motors</Link>
        </section>

        <section>
          <h2>Contact</h2>
          <p>Phone: +1 (000) 000-0000</p>
          <p>Email: sales@example.com</p>
          <p>Address: Industrial supply hub placeholder</p>
          <p className="placeholder-label">Contact details are placeholders</p>
        </section>
      </div>
      <div className="site-footer__bottom">
        <div className="layout-container">
          <p>&copy; {year} Automation Parts Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

