# Project Structure

This file tracks stable routes, IDs, component locations, mock data, and development progress. Update it after every future development step.

## Routes

| Route | Page | Status |
| --- | --- | --- |
| `/` | Home | Complete responsive Home page |
| `/product/:id` | Product | Placeholder page, route preserved |
| `/category/:slug` | Category | Complete responsive category listing |
| `/cart` | Cart | Placeholder page |
| `/checkout` | Checkout | Placeholder page |
| `/login` | Login | Placeholder page |
| `/register` | Register | Placeholder page |
| `/wishlist` | Wishlist | Placeholder page |
| `/orders` | Orders | Placeholder page |
| `/profile` | Profile | Placeholder page |
| `/contact` | Contact | Placeholder page |
| `/about` | About | Placeholder page |
| `/search` | Search | Placeholder page |
| `*` | NotFound | Placeholder page |

## Pages

All page folders live in `src/pages/` and follow `PageName/PageName.tsx` plus `PageName/index.ts`.

- Home
- Product
- Category
- Cart
- Checkout
- Login
- Register
- Wishlist
- Orders
- Profile
- Contact
- About
- Search
- NotFound

## Component Locations

Shared layout components:

- `src/components/layout/TopBar`
- `src/components/layout/Header`
- `src/components/layout/SearchBar`
- `src/components/layout/Navbar`
- `src/components/layout/MobileMenu`
- `src/components/layout/Breadcrumb`
- `src/components/layout/Sidebar`
- `src/components/layout/Footer`
- `src/components/layout/Layout`

Home components:

- `src/components/home/HeroSection`
- `src/components/home/CategorySection`
- `src/components/home/FeaturedProducts`
- `src/components/home/BrandsSection`
- `src/components/home/BenefitsSection`
- `src/components/home/PromoBanner`
- `src/components/home/NewsletterSection`

Product display components:

- `src/components/product/ProductCard`
- `src/components/product/ProductGrid`
- `src/components/product/ProductBadge`

Category components:

- `src/components/category/CategoryHeader`
- `src/components/category/ProductFilters`
- `src/components/category/ProductSort`
- `src/components/category/ActiveFilters`
- `src/components/category/MobileFilterDrawer`
- `src/components/category/Pagination`
- `src/components/category/EmptyProductState`
- `src/components/category/types.ts`

## Category Slugs

These slugs are route-facing identifiers. Do not rename them silently.

- `sensors`
- `plcs`
- `drives`

## Product ID Format

Current mock product IDs are stable route-facing identifiers and must not be silently renamed or regenerated.

Current preserved format:

- Sensors: `p-1001` through `p-1012`
- PLCs/controllers: `p-2001` through `p-2012`
- Drives/motors: `p-3001` through `p-3012`

Future new product IDs should be stable, readable, and unique. If a future migration changes the format, document the old ID, new ID, and reason in the ID Rename Log.

## Important UI Section IDs

Central source: `src/constants/identifiers.ts`.

- `app-shell`
- `page-content`
- `main-header`
- `site-search`
- `search-category`
- `main-navigation`
- `all-categories-control`
- `mobile-menu`
- `mobile-menu-trigger`
- `mobile-menu-drawer`
- `mobile-menu-close`
- `home-hero`
- `home-categories`
- `featured-products`
- `promo-banner`
- `brands-section`
- `benefits-section`
- `newsletter-section`
- `category-header`
- `category-filters`
- `mobile-category-filters`
- `category-results`
- `category-sort`
- `mobile-filter-drawer`
- `product-gallery`
- `product-information`
- `product-specifications`
- `related-products`
- `delivery-pincode`
- `cart-drawer`
- `wishlist-panel`

## Context Names

Current context placeholders:

- `AuthContext`
- `CartContext`
- `ThemeContext`
- `WishlistContext`

## Local-Storage Keys

Central source: `src/constants/identifiers.ts`.

- `automation-store-cart`
- `automation-store-wishlist`
- `automation-store-auth-user`
- `automation-store-recently-viewed`

No feature currently writes to local storage.

## Mock Data Files

- `src/data/categories.ts`
- `src/data/products.ts`
- `src/data/brands.ts`

## Completed Features By Step

- Step 5: Created page folders and page barrel exports.
- Step 6: Configured React Router with `BrowserRouter` in `src/main.tsx`.
- Step 7: Built shared responsive layout.
- Step 8: Built responsive Home page, product cards, product grid, badges, and typed mock data.
- Step 9: Built responsive Category page with URL-synced filters, sorting, mobile filter drawer, and pagination.
- ID tracking step: Added central stable UI IDs/storage keys, documented project structure, and preserved existing route-facing IDs.

## Files That Should Not Be Renamed

Route and app entry files:

- `src/main.tsx`
- `src/App.tsx`
- `src/pages/index.ts`

Route-facing data files:

- `src/data/categories.ts`
- `src/data/products.ts`

Stable ID registry:

- `src/constants/identifiers.ts`

Existing page folders under `src/pages/` should not be renamed unless routing is updated deliberately and documented.

## ID Rename Log

No ID renames have been performed.

If an ID must be renamed later, add:

- Old ID
- New ID
- Reason
- Date
- Files changed

## Current Build Status

`npm run build` passes after the ID tracking step.
