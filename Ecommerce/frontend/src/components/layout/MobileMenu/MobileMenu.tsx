import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import { UI_IDS } from "../../../constants/identifiers";

const menuItems = [
  { label: "Home", path: "/" },
  { label: "All Products", path: "/search" },
  { label: "Sensors", path: "/category/sensors" },
  { label: "PLCs", path: "/category/plcs" },
  { label: "Drives", path: "/category/drives" },
  { label: "Wishlist", path: "/wishlist" },
  { label: "Cart", path: "/cart" },
  { label: "Orders", path: "/orders" },
  { label: "About Us", path: "/about" },
  { label: "Contact Us", path: "/contact" },
];

const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("mobile-menu-open", isOpen);

    return () => {
      document.body.classList.remove("mobile-menu-open");
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <div id={UI_IDS.mobileMenu} className="mobile-menu">
      <button
        id={UI_IDS.mobileMenuTrigger}
        className="mobile-menu__trigger"
        type="button"
        aria-label="Open navigation menu"
        aria-controls={UI_IDS.mobileMenuDrawer}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
      >
        <FaBars aria-hidden="true" />
      </button>

      <div
        className={isOpen ? "mobile-menu__backdrop is-open" : "mobile-menu__backdrop"}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <aside
        id={UI_IDS.mobileMenuDrawer}
        className={isOpen ? "mobile-menu__drawer is-open" : "mobile-menu__drawer"}
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
      >
        <div className="mobile-menu__header">
          <Link to="/" className="mobile-menu__brand" onClick={closeMenu}>
            Automation Parts Store
          </Link>
          <button id={UI_IDS.mobileMenuClose} type="button" aria-label="Close navigation menu" onClick={closeMenu}>
            <FaTimes aria-hidden="true" />
          </button>
        </div>

        <nav className="mobile-menu__links" aria-label="Mobile primary navigation">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={closeMenu}
              className={({ isActive }) => (isActive ? "is-active" : undefined)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </div>
  );
};

export default MobileMenu;



