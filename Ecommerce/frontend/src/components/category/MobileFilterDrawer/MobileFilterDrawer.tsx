import { type ReactNode, useEffect, useRef } from "react";
import { FaFilter, FaTimes } from "react-icons/fa";
import { UI_IDS } from "../../../constants/identifiers";

type MobileFilterDrawerProps = {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  children: ReactNode;
};

const MobileFilterDrawer = ({ isOpen, onOpen, onClose, children }: MobileFilterDrawerProps) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.classList.toggle("category-filter-open", isOpen);

    if (isOpen) {
      closeButtonRef.current?.focus();
    }

    return () => {
      document.body.classList.remove("category-filter-open");
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div className="mobile-filter">
      <button
        type="button"
        className="button button--ghost mobile-filter__trigger"
        aria-label="Open product filters"
        aria-controls={UI_IDS.mobileFilterDrawer}
        aria-expanded={isOpen}
        onClick={onOpen}
      >
        <FaFilter aria-hidden="true" />
        Filters
      </button>

      <div className={isOpen ? "mobile-filter__backdrop is-open" : "mobile-filter__backdrop"} onClick={onClose} aria-hidden="true" />

      <aside
        id={UI_IDS.mobileFilterDrawer}
        className={isOpen ? "mobile-filter__drawer is-open" : "mobile-filter__drawer"}
        aria-label="Mobile product filters"
        aria-hidden={!isOpen}
      >
        <div className="mobile-filter__header">
          <h2>Filter Products</h2>
          <button type="button" ref={closeButtonRef} aria-label="Close product filters" onClick={onClose}>
            <FaTimes aria-hidden="true" />
          </button>
        </div>
        <div className="mobile-filter__body">{children}</div>
      </aside>
    </div>
  );
};

export default MobileFilterDrawer;




