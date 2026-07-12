"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type FocusEvent, type KeyboardEvent, useEffect, useRef, useState } from "react";
import { FaChevronDown, FaLayerGroup } from "react-icons/fa";
import { UI_IDS } from "@/constants/identifiers";
import { NAVIGATION_LABELS } from "@/constants/store";
import { categories } from "@/data/categories";

const mainLinks = [
  { label: NAVIGATION_LABELS.home, href: "/" },
  { label: NAVIGATION_LABELS.contact, href: "/contact" },
  { label: NAVIGATION_LABELS.aboutUs, href: "/about" },
  { label: NAVIGATION_LABELS.ourNetwork, href: "/our-network" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);
  const productsButtonRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const isProductsActive = pathname.startsWith("/search") || pathname.startsWith("/category");

  useEffect(() => {
    if (!isProductsOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!productsRef.current?.contains(event.target as Node)) {
        setIsProductsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isProductsOpen]);

  const closeProductsMenu = (restoreFocus = false) => {
    setIsProductsOpen(false);

    if (restoreFocus) {
      productsButtonRef.current?.focus();
    }
  };

  const handleProductsKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setIsProductsOpen((value) => !value);
    }

    if (event.key === "Escape") {
      event.preventDefault();
      closeProductsMenu(true);
    }
  };

  const handleProductsBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsProductsOpen(false);
    }
  };

  const handleProductsContainerKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeProductsMenu(true);
    }
  };

  return (
    <nav id={UI_IDS.mainNavigation} className="hidden bg-[var(--navy-2)] text-white lg:block" aria-label="Primary navigation">
      <div className="storefront-container flex min-h-12 items-center gap-2">
        <Link className={isActive("/") ? "nav-link nav-link-active" : "nav-link"} href="/">
          {NAVIGATION_LABELS.home}
        </Link>

        <div
          ref={productsRef}
          className="relative"
          onMouseEnter={() => setIsProductsOpen(true)}
          onMouseLeave={() => {
            if (!productsRef.current?.contains(document.activeElement)) {
              setIsProductsOpen(false);
            }
          }}
          onBlur={handleProductsBlur}
          onKeyDown={handleProductsContainerKeyDown}
        >
          <button
            id={UI_IDS.allCategoriesControl}
            ref={productsButtonRef}
            className={isProductsActive ? "nav-link nav-link-active gap-2" : "nav-link gap-2"}
            type="button"
            aria-expanded={isProductsOpen}
            aria-haspopup="menu"
            aria-controls={UI_IDS.productsDropdown}
            onClick={() => setIsProductsOpen((value) => !value)}
            onKeyDown={handleProductsKeyDown}
          >
            {NAVIGATION_LABELS.productsParts}
            <FaChevronDown
              aria-hidden="true"
              className={isProductsOpen ? "rotate-180 text-xs transition motion-reduce:transition-none" : "text-xs transition motion-reduce:transition-none"}
            />
          </button>

          {isProductsOpen ? (
            <div
              id={UI_IDS.productsDropdown}
              className="absolute left-0 top-full z-50 grid w-[23rem] translate-y-0 gap-2 rounded-b-xl border border-[var(--border)] bg-white p-3 text-[var(--foreground)] opacity-100 shadow-2xl transition motion-reduce:transition-none"
              role="menu"
              aria-labelledby={UI_IDS.allCategoriesControl}
            >
              <Link
                className="grid gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 text-sm transition hover:border-[var(--blue)] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] motion-reduce:transition-none"
                href="/search"
                role="menuitem"
                onClick={() => closeProductsMenu()}
              >
                <span className="flex items-center gap-2 font-black text-[var(--navy)]">
                  <FaLayerGroup aria-hidden="true" className="text-[var(--blue)]" />
                  {NAVIGATION_LABELS.allProducts}
                </span>
                <span className="text-xs font-semibold leading-5 text-[var(--muted)]">Browse every migrated automation part.</span>
              </Link>

              {categories.map((category) => {
                const href = `/category/${category.slug}`;
                return (
                  <Link
                    key={category.slug}
                    className={
                      isActive(href)
                        ? "grid gap-1 rounded-lg border border-[var(--blue)] bg-[var(--blue)]/10 p-3 text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] motion-reduce:transition-none"
                        : "grid gap-1 rounded-lg border border-transparent p-3 text-sm transition hover:border-[var(--border)] hover:bg-[var(--surface)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] motion-reduce:transition-none"
                    }
                    href={href}
                    role="menuitem"
                    onClick={() => closeProductsMenu()}
                  >
                    <span className="font-black text-[var(--navy)]">{category.name}</span>
                    <span className="text-xs font-semibold leading-5 text-[var(--muted)]">{category.menuDescription}</span>
                  </Link>
                );
              })}
            </div>
          ) : null}
        </div>

        {mainLinks.slice(1).map((item) => (
          <Link key={item.href} className={isActive(item.href) ? "nav-link nav-link-active" : "nav-link"} href={item.href}>
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
