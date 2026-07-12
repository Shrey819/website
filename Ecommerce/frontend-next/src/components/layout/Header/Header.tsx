import Link from "next/link";
import { FaHeart, FaRegUser, FaShoppingCart } from "react-icons/fa";
import { UI_IDS } from "@/constants/identifiers";
import { NAVIGATION_LABELS, STORE_CONFIG } from "@/constants/store";
import MobileMenu from "../MobileMenu";
import SearchBar from "../SearchBar";

export default function Header() {
  return (
    <header id={UI_IDS.mainHeader} className="border-b border-[var(--border)] bg-white">
      <div className="storefront-container grid min-h-20 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 lg:grid-cols-[minmax(230px,300px)_minmax(320px,1fr)_auto] lg:gap-5">
        <div className="flex min-w-0 items-center gap-3">
          <MobileMenu />
          <Link className="flex min-w-0 items-center gap-3 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--blue)]" href="/" aria-label={`${STORE_CONFIG.name} home`}>
            <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-[var(--navy)] text-sm font-black text-white">{STORE_CONFIG.shortName}</span>
            <span className="min-w-0">
              <strong className="block truncate text-base leading-tight text-[var(--navy)]">{STORE_CONFIG.name}</strong>
              <small className="hidden text-xs text-[var(--muted)] sm:block">{STORE_CONFIG.tagline}</small>
            </span>
          </Link>
        </div>

        <div className="order-3 col-span-2 lg:order-none lg:col-span-1">
          <SearchBar />
        </div>

        <nav className="flex justify-end gap-2" aria-label="Account and shopping links">
          <Link className="header-action" href="/login" aria-label="Login or account">
            <FaRegUser aria-hidden="true" />
            <span className="hidden xl:inline">{NAVIGATION_LABELS.account}</span>
          </Link>
          <Link className="header-action relative" href="/wishlist" aria-label="Wishlist with placeholder count 0">
            <FaHeart aria-hidden="true" />
            <span className="hidden xl:inline">{NAVIGATION_LABELS.wishlist}</span>
            <strong className="count-badge">{STORE_CONFIG.wishlistCountPlaceholder}</strong>
          </Link>
          <Link className="header-action relative" href="/cart" aria-label="Cart with placeholder count 0">
            <FaShoppingCart aria-hidden="true" />
            <span className="hidden xl:inline">{NAVIGATION_LABELS.cart}</span>
            <strong className="count-badge">{STORE_CONFIG.cartCountPlaceholder}</strong>
          </Link>
        </nav>
      </div>
    </header>
  );
}
