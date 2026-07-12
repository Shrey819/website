"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaBars, FaChevronDown, FaLayerGroup, FaTimes } from "react-icons/fa";
import { UI_IDS } from "@/constants/identifiers";
import { NAVIGATION_LABELS, STORE_CONFIG } from "@/constants/store";
import { categories } from "@/data/categories";

const mainLinks = [
  { label: NAVIGATION_LABELS.home, href: "/" },
  { label: NAVIGATION_LABELS.contact, href: "/contact" },
  { label: NAVIGATION_LABELS.aboutUs, href: "/about" },
  { label: NAVIGATION_LABELS.ourNetwork, href: "/our-network" },
];

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const pathname = usePathname();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.classList.toggle("mobile-menu-open", isOpen);

    if (isOpen) {
      closeRef.current?.focus();
    }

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
        setIsProductsOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const closeMenu = () => {
    setIsOpen(false);
    setIsProductsOpen(false);
    triggerRef.current?.focus();
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const isProductsActive = pathname.startsWith("/search") || pathname.startsWith("/category");

  return (
    <div id={UI_IDS.mobileMenu} className="lg:hidden">
      <button
        id={UI_IDS.mobileMenuTrigger}
        ref={triggerRef}
        className="grid size-11 place-items-center rounded-lg border border-[var(--border)] bg-white text-[var(--navy)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]"
        type="button"
        aria-label="Open navigation menu"
        aria-controls={UI_IDS.mobileMenuDrawer}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
      >
        <FaBars aria-hidden="true" />
      </button>

      <div
        className={isOpen ? "fixed inset-0 z-40 bg-slate-950/45 opacity-100" : "pointer-events-none fixed inset-0 z-40 bg-slate-950/45 opacity-0"}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <aside
        id={UI_IDS.mobileMenuDrawer}
        className={
          isOpen
            ? "fixed inset-y-0 left-0 z-50 w-[min(88vw,360px)] translate-x-0 overflow-y-auto bg-white shadow-2xl transition motion-reduce:transition-none"
            : "fixed inset-y-0 left-0 z-50 w-[min(88vw,360px)] -translate-x-full overflow-y-auto bg-white shadow-2xl transition motion-reduce:transition-none"
        }
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] p-4">
          <Link className="font-black text-[var(--navy)]" href="/" onClick={closeMenu}>
            {STORE_CONFIG.name}
          </Link>
          <button
            id={UI_IDS.mobileMenuClose}
            ref={closeRef}
            className="grid size-10 place-items-center rounded-lg border border-[var(--border)] text-[var(--navy)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]"
            type="button"
            aria-label="Close navigation menu"
            onClick={closeMenu}
          >
            <FaTimes aria-hidden="true" />
          </button>
        </div>

        <nav className="grid gap-1 p-3" aria-label="Mobile primary navigation">
          <Link className={mobileLinkClass(isActive("/"))} href="/" onClick={closeMenu}>
            {NAVIGATION_LABELS.home}
          </Link>

          <button
            className={mobileLinkClass(isProductsActive, "w-full justify-between text-left")}
            type="button"
            aria-label="Toggle Products / Parts submenu"
            aria-expanded={isProductsOpen}
            aria-controls={UI_IDS.mobileProductsSubmenu}
            onClick={() => setIsProductsOpen((value) => !value)}
          >
            <span>{NAVIGATION_LABELS.productsParts}</span>
            <FaChevronDown
              aria-hidden="true"
              className={isProductsOpen ? "rotate-180 text-xs transition motion-reduce:transition-none" : "text-xs transition motion-reduce:transition-none"}
            />
          </button>

          <div id={UI_IDS.mobileProductsSubmenu} className={isProductsOpen ? "grid gap-1 py-1 pl-3" : "hidden"} aria-label="Products / Parts links">
            <Link className={mobileSubLinkClass(isActive("/search"))} href="/search" onClick={closeMenu}>
              <FaLayerGroup aria-hidden="true" className="text-[var(--blue)]" />
              {NAVIGATION_LABELS.allProducts}
            </Link>
            {categories.map((category) => {
              const href = `/category/${category.slug}`;
              return (
                <Link key={category.slug} className={mobileSubLinkClass(isActive(href))} href={href} onClick={closeMenu}>
                  {category.name}
                </Link>
              );
            })}
          </div>

          {mainLinks.slice(1).map((item) => (
            <Link key={item.href} className={mobileLinkClass(isActive(item.href))} href={item.href} onClick={closeMenu}>
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
    </div>
  );
}

function mobileLinkClass(isActive: boolean, extraClass = "") {
  const base =
    "inline-flex min-h-11 items-center rounded-lg px-3 py-3 font-bold transition hover:bg-[var(--surface)] focus-visible:bg-[var(--surface)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] motion-reduce:transition-none";
  const state = isActive ? "bg-[var(--surface)] text-[var(--blue)]" : "text-[var(--foreground)]";

  return `${base} ${state} ${extraClass}`;
}

function mobileSubLinkClass(isActive: boolean) {
  const base =
    "inline-flex min-h-11 items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold transition hover:bg-[var(--surface)] focus-visible:bg-[var(--surface)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] motion-reduce:transition-none";
  const state = isActive ? "bg-[var(--blue)]/10 text-[var(--blue-dark)]" : "text-[var(--foreground)]";

  return `${base} ${state}`;
}
