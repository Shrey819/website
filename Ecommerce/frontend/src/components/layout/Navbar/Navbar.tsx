import { Link, NavLink } from "react-router-dom";
import { FaChevronDown } from "react-icons/fa";
import { UI_IDS } from "../../../constants/identifiers";

const navItems = [
  { label: "Home", path: "/" },
  { label: "All Products", path: "/search" },
  { label: "Sensors", path: "/category/sensors" },
  { label: "PLCs", path: "/category/plcs" },
  { label: "Drives", path: "/category/drives" },
  { label: "About Us", path: "/about" },
  { label: "Contact Us", path: "/contact" },
];

const Navbar = () => {
  return (
    <nav id={UI_IDS.mainNavigation} className="main-nav" aria-label="Primary navigation">
      <div className="layout-container main-nav__inner">
        <Link id={UI_IDS.allCategoriesControl} to="/search" className="main-nav__categories" aria-label="Browse all categories">
          <span>All Categories</span>
          <FaChevronDown aria-hidden="true" />
        </Link>
        <div className="main-nav__links">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => (isActive ? "main-nav__link is-active" : "main-nav__link")}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;



