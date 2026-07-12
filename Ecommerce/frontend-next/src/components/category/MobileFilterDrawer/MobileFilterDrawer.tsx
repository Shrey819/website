"use client";

import { useEffect, useRef, useState } from "react";
import { FaFilter, FaTimes } from "react-icons/fa";
import ProductFilters from "@/components/category/ProductFilters";
import { UI_IDS } from "@/constants/identifiers";
import type { BrandFilterOption, CategoryFilterState, PriceBounds } from "@/types/categoryFilters";

type MobileFilterDrawerProps = {
  categorySlug: string;
  brandOptions: BrandFilterOption[];
  priceBounds: PriceBounds;
  currentFilters: CategoryFilterState;
  activeFilterCount: number;
};

const focusableSelector = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

export default function MobileFilterDrawer({
  categorySlug,
  brandOptions,
  priceBounds,
  currentFilters,
  activeFilterCount,
}: MobileFilterDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const closeDrawer = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDrawer();
        return;
      }

      if (event.key !== "Tab" || !drawerRef.current) {
        return;
      }

      const focusableElements = Array.from(drawerRef.current.querySelectorAll<HTMLElement>(focusableSelector));
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!firstElement || !lastElement) {
        return;
      }

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        id={UI_IDS.categoryMobileFilterTrigger}
        ref={triggerRef}
        className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border)] bg-white px-4 text-sm font-black text-[var(--navy)] shadow-sm hover:border-[var(--blue)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]"
        type="button"
        aria-controls={UI_IDS.categoryMobileFilterDrawer}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
      >
        <FaFilter aria-hidden="true" />
        Filters
        {activeFilterCount > 0 ? (
          <span className="rounded-full bg-[var(--blue)] px-2 py-0.5 text-xs text-white">
            {activeFilterCount}
          </span>
        ) : null}
      </button>

      {isOpen ? (
        <div className="fixed inset-0 z-[70]">
          <button className="absolute inset-0 size-full bg-slate-950/50" type="button" aria-label="Close filters" onClick={closeDrawer} />
          <div
            id={UI_IDS.categoryMobileFilterDrawer}
            ref={drawerRef}
            className="absolute inset-x-0 bottom-0 max-h-[88svh] overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:left-auto sm:right-4 sm:top-4 sm:h-[calc(100svh-2rem)] sm:w-[min(92vw,420px)] sm:rounded-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby={UI_IDS.categoryMobileFilterTitle}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[var(--border)] bg-white p-4">
              <h2 id={UI_IDS.categoryMobileFilterTitle} className="text-lg font-black text-[var(--navy)]">
                Filter Products
              </h2>
              <button
                ref={closeRef}
                className="grid size-10 place-items-center rounded-lg border border-[var(--border)] text-[var(--navy)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]"
                type="button"
                aria-label="Close filter drawer"
                onClick={closeDrawer}
              >
                <FaTimes aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 pb-24">
              <ProductFilters
                categorySlug={categorySlug}
                brandOptions={brandOptions}
                priceBounds={priceBounds}
                currentFilters={currentFilters}
                idPrefix="mobile"
                onApplied={closeDrawer}
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
