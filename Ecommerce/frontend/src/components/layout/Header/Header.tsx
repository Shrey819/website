import { Link } from "react-router-dom";
import { FaHeart, FaRegUser, FaShoppingCart } from "react-icons/fa";
import { UI_IDS } from "../../../constants/identifiers";
import SearchBar from "../SearchBar";
import MobileMenu from "../MobileMenu";

const Header = () => {
  return (
    <header id={UI_IDS.mainHeader} className="site-header">
      <div className="layout-container site-header__inner">
        <div className="site-header__brand-row">
          <MobileMenu />
          <Link to="/" className="site-header__brand" aria-label="Automation Parts Store home">
            <span className="site-header__brand-mark">APS</span>
            <span>
              <strong>Automation Parts Store</strong>
              <small>Industrial components marketplace</small>
            </span>
          </Link>
        </div>

        <div className="site-header__search">
          <SearchBar />
        </div>

        <nav className="site-header__actions" aria-label="Account and shopping links">
          <Link to="/login" className="icon-link" aria-label="Login or account">
            <FaRegUser aria-hidden="true" />
            <span>Account</span>
          </Link>
          <Link to="/wishlist" className="icon-link icon-link--count" aria-label="Wishlist with placeholder count 0">
            <FaHeart aria-hidden="true" />
            <span>Wishlist</span>
            <strong>0</strong>
            <em>Placeholder</em>
          </Link>
          <Link to="/cart" className="icon-link icon-link--count" aria-label="Cart with placeholder count 0">
            <FaShoppingCart aria-hidden="true" />
            <span>Cart</span>
            <strong>0</strong>
            <em>Placeholder</em>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;



