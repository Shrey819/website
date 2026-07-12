# Project Structure

This file tracks stable routes, IDs, component locations, mock data, and development progress. Update it after every future development step.

## Active Frontend

`frontend-next` is now the active SEO-friendly frontend migration target. The old Vite project at `D:\website_bulding\Ecommerce\frontend` is the read-only migration source.

## Architecture

- Framework: Next.js 16 App Router
- Language: React and TypeScript
- Routing: Next.js file-system routing under `src/app`
- Styling: Tailwind CSS for components plus `globals.css` for tokens, base styles, accessibility helpers, and small shared utilities
- React Router: Not used in `frontend-next`

## Routes

| App Router path | URL | Page | Status |
| --- | --- | --- | --- |
| `src/app/page.tsx` | `/` | Home | Hero section complete inside shared storefront layout |
| `src/app/product/[id]/page.tsx` | `/product/:id` | Product | Placeholder with product lookup inside shared storefront layout |
| `src/app/category/[slug]/page.tsx` | `/category/:slug` | Category | Server-rendered category foundation with breadcrumb, header, results toolbar, and product grid |
| `src/app/cart/page.tsx` | `/cart` | Cart | Placeholder inside shared storefront layout |
| `src/app/checkout/page.tsx` | `/checkout` | Checkout | Placeholder inside shared storefront layout |
| `src/app/login/page.tsx` | `/login` | Login | Placeholder inside shared storefront layout |
| `src/app/register/page.tsx` | `/register` | Register | Placeholder inside shared storefront layout |
| `src/app/wishlist/page.tsx` | `/wishlist` | Wishlist | Placeholder inside shared storefront layout |
| `src/app/orders/page.tsx` | `/orders` | Orders | Placeholder inside shared storefront layout |
| `src/app/profile/page.tsx` | `/profile` | Profile | Placeholder inside shared storefront layout |
| `src/app/contact/page.tsx` | `/contact` | Contact | Placeholder inside shared storefront layout |
| `src/app/about/page.tsx` | `/about` | About | Placeholder inside shared storefront layout |
| `src/app/our-network/page.tsx` | `/our-network` | Our Network | Server-rendered placeholder with static metadata |
| `src/app/search/page.tsx` | `/search` | Search | Placeholder inside shared storefront layout |
| `src/app/sitemap.ts` | `/sitemap.xml` | Sitemap | Generated from public static routes plus category and product data |
| `src/app/robots.ts` | `/robots.txt` | Robots | Allows public catalogue crawling and disallows unfinished account/transactional routes |
| `src/app/not-found.tsx` | Not-found boundary | NotFound | Placeholder inside shared storefront layout |

## Pages

All pages now live under `src/app`. Dynamic route params use App Router page props, not React Router.

## Component Locations

Shared storefront layout components now live in `src/components/layout/`:

- `TopBar`
- `Header`
- `SearchBar`
- `Navbar`
- `MobileMenu`
- `Footer`
- `WhatsAppButton`
- `StorefrontLayout`

Client component boundaries:

- `SearchBar`: client, uses `useRouter` and controlled inputs.
- `Navbar`: client, uses `usePathname`, Products / Parts dropdown state, outside-click handling, Escape handling, hover, click, and keyboard focus behavior.
- `MobileMenu`: client, uses state, effects, browser focus, body scroll lock, Escape/backdrop closing, and the Products / Parts accordion.

Server components:

- `TopBar`
- `Header`
- `Footer`
- `WhatsAppButton`
- `StorefrontLayout`

Responsive shell sizing is centralized in `src/app/globals.css` through `.storefront-container`, capped by `--storefront-max-width: 1360px`. TopBar, Header, Navbar, main content, and Footer use this shared container so full-width backgrounds remain aligned while page content uses large desktop space without overextending text.

Home components:

- `src/components/home/HeroSection`
- `src/components/home/CategorySection`
- `src/components/home/FeaturedProducts`
- `src/components/home/PromoBanner`
- `src/components/home/BrandsSection`
- `src/components/home/BenefitsSection`
- `src/components/home/EnquirySection`
- `src/components/home/EnquiryForm`

SEO components:

- `src/components/seo/JsonLd`

Navigation components:

- `src/components/navigation/Breadcrumb`

Category components:

- `src/components/category/CategoryCard`
- `src/components/category/CategoryHeader`
- `src/components/category/CategoryResultsHeader`
- `src/components/category/ProductFilters`
- `src/components/category/ProductSort`
- `src/components/category/ActiveFilters`
- `src/components/category/EmptyProductState`
- `src/components/category/Pagination`
- `src/components/category/MobileFilterDrawer`

Product components:

- `src/components/product/ProductBadge`
- `src/components/product/ProductCard`
- `src/components/product/ProductCardActions`
- `src/components/product/ProductGrid`
- `src/components/product/ProductGallery`
- `src/components/product/ProductVisual`

Product detail Step 5A foundation is active; final pricing/actions, quantity, delivery checker, specifications, reviews, tabs, and related products are intentionally deferred.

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

All 36 products were migrated from the Vite source data.

## Important UI Section IDs

Central source: `src/constants/identifiers.ts`.

- `app-shell`
- `storefront-layout`
- `skip-to-content`
- `page-content`
- `main-header`
- `site-footer`
- `site-search`
- `search-category`
- `main-navigation`
- `all-categories-control`
- `products-dropdown`
- `mobile-menu`
- `mobile-menu-trigger`
- `mobile-menu-drawer`
- `mobile-menu-close`
- `mobile-products-submenu`
- `home-page`
- `home-hero`
- `home-hero-content`
- `home-hero-visual`
- `home-categories`
- `our-network-page`
- `featured-products`
- `featured-product-grid`
- `promo-banner`
- `brands-section`
- `benefits-section`
- `home-enquiry`
- `home-enquiry-form`
- `enquiry-form-status`
- `newsletter-section`
- `category-page`
- `category-breadcrumb`
- `category-header`
- `category-filters`
- `category-filter-form`
- `category-active-filters`
- `mobile-category-filters`
- `category-results`
- `category-product-grid`
- `category-sort`
- `category-empty-state`
- `category-pagination`
- `category-mobile-filter-trigger`
- `category-mobile-filter-drawer`
- `category-mobile-filter-title`
- `mobile-filter-drawer`
- `product-page`
- `product-breadcrumb`
- `product-main`
- `product-gallery`
- `product-gallery-main`
- `product-gallery-thumbnails`
- `product-gallery-modal`
- `product-info`
- `product-information`
- `product-specifications`
- `product-not-found`
- `related-products`
- `delivery-pincode`
- `cart-drawer`
- `wishlist-panel`
- `whatsapp-button`

## Store Configuration

Central source: `src/constants/store.ts`.

Contains temporary store name, placeholder phone, placeholder email, placeholder WhatsApp number, placeholder address, and navigation labels. Replace placeholder contact values only when real business details are provided.

## Context Names

Context placeholders from the source are not migrated into active providers yet.

Known source context names:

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

No feature currently writes to local storage in `frontend-next`.

## Mock Data Files

- `src/data/categories.ts`
- `src/data/products.ts`
- `src/data/brands.ts`

Category display data includes stable slugs, names, descriptions, menu descriptions, highlights, and visual keys. Product counts are calculated from `src/data/products.ts`, not manually stored in category data.

Brand display data is reconciled against `src/data/products.ts`; the Home brands section displays only brand names that are present in product data and calculates product counts from the central product catalogue.

## Type Files

- `src/types/product.ts`
- `src/types/category.ts`
- Additional placeholder source types migrated under `src/types` for future steps.

Product gallery types in `src/types/product.ts`:

- `ProductGalleryVariant`: `front`, `detail`, or `context`.
- `ProductGalleryItem`: stable `key`, label, description, visual variant, and optional future image path.

## Utility Files

- `src/utils/formatCurrency.ts`
- `src/utils/siteUrl.ts`
- `src/utils/productGallery.ts`

`src/utils/productGallery.ts` derives three deterministic placeholder gallery entries per product from the current product ID, category, brand, and SKU. This keeps all 36 product records unchanged while preparing a typed replacement path for future local product images.

## SEO Foundation

`src/app/layout.tsx` defines default metadata, title template, description, metadata base, Open Graph defaults, Twitter card defaults, and robots defaults.

Dynamic SEO exists for:

- `src/app/product/[id]/page.tsx`
- `src/app/category/[slug]/page.tsx`

Static generation params are generated from typed data for product IDs and category slugs.

Product page structure for `src/app/product/[id]/page.tsx`:

- Server-side product lookup awaits Next.js 16 route params and validates the exact `p-0000`-style product ID before reading central product data.
- Invalid, malformed, or unknown product IDs call `notFound()` and render `src/app/product/[id]/not-found.tsx`.
- Breadcrumb: Home, Products / Parts, product category, current product.
- Main product foundation: `ProductGallery` on the left and a temporary server-rendered product info shell on the right.
- Product info shell currently contains brand, one H1 product name, SKU/model, category link, and readable stock status.
- Product metadata preserves the product name, brand/SKU description, clean canonical `/product/${product.id}`, Open Graph values, and `index, follow` for valid products.
- Product JSON-LD, Offer schema, reviews, final pricing/actions, quantity controls, delivery checker, specifications, tabs, and related products are not part of Step 5A.

Product gallery placeholder strategy:

- `ProductGallery` is the Step 5A client component for selected visual state and lightbox behavior.
- `ProductVisual` renders typed code-based industrial visuals; no external image URLs or broken image elements are used.
- Every product receives deterministic `front`, `detail`, and `context` gallery keys through `getProductGallery(product)`.
- Placeholder visuals are labelled as illustrative and can later be replaced by local image paths through the optional `futureImagePath` field.
- Modal behavior includes close button, Escape close, backdrop close, body-scroll lock, focus entry, focus containment, and focus restoration.

Product Step 5A server/client boundaries:

- Server: product route page, product-specific not-found page, Breadcrumb, ProductVisual source component, and product info placeholder shell.
- Client: ProductGallery only for gallery state, thumbnail selection, previous/next controls, and modal interaction.

Category page structure for `src/app/category/[slug]/page.tsx`:

- Breadcrumb: Home, Products / Parts, current category.
- CategoryHeader: one H1, category description, derived product count, typed highlights, and code-based industrial visual.
- ActiveFilters: server-generated removable filter chips and Clear All link when query filters are active.
- Results layout: ProductFilters sidebar plus results column.
- CategoryResultsHeader: filtered product count summary and ProductSort control.
- ProductGrid, Pagination, or EmptyProductState: reused product grid rendering the current page of products filtered by `product.categorySlug`, URL filters, selected sort, and normalized page.

Category filter query parameters:

- `brands`: comma-separated or repeated brand names; unknown brands are ignored.
- `minPrice`: non-negative current-price minimum.
- `maxPrice`: non-negative current-price maximum.
- `stock`: `all`, `in-stock`, or `out-of-stock`; `all` is omitted from generated URLs.
- `rating`: supported minimum ratings `3`, `4`, or `4.5`.
- `sort`: `relevance`, `price-asc`, `price-desc`, `name-asc`, or `rating-desc`; `relevance` is omitted from generated URLs.
- `page`: positive integer page number; page `1` is omitted from generated URLs and invalid/out-of-range values are normalized.

Category pagination:

- Central page-size constant: `CATEGORY_PAGE_SIZE = 6` in `src/utils/categoryFilters.ts`.
- Pagination is applied after filtering and sorting.
- Pagination links preserve active filters and sorting, omit `page=1`, and target `#category-results`.
- `CategoryResultsHeader` displays the current result range, such as `Showing 1-6 of 12 products`.

Category JSON-LD rules:

- `src/app/category/[slug]/page.tsx` uses the centralized `JsonLd` component and `absoluteUrl()` helper.
- Clean category URLs output `BreadcrumbList`, `CollectionPage`, and a full deterministic category `ItemList`.
- Category `BreadcrumbList` matches the visible breadcrumb: Home, Products / Parts, current category.
- Category `CollectionPage` uses only the category name, category description, clean canonical category URL, and a reference to the category `ItemList`.
- Category `ItemList` is generated from central product data by `product.categorySlug`, sorted by the existing relevance order, and links to `/product/${product.id}`.
- Filtered, sorted, paginated, or otherwise non-default query URLs output only the `BreadcrumbList`; they do not output a contradictory full category `ItemList`.
- Product and Offer structured data are intentionally not emitted from category cards.

Category canonical and indexing rules:

- Every category variant uses the clean canonical URL `/category/${category.slug}`.
- Clean category URLs use `index, follow`.
- Non-default category query URLs use `noindex, follow` while keeping product links crawlable.
- Default-equivalent parameters such as `page=1` and `sort=relevance` normalize as clean for metadata decisions.
- Unknown non-empty query parameters are handled conservatively with `noindex, follow`; they do not change the canonical URL.

Category filtering pipeline:

- Validate category slug and call `notFound()` for invalid slugs.
- Select products matching `product.categorySlug`.
- Parse and normalize untrusted URL query parameters.
- Apply brand, price, stock, and minimum-rating filters.
- Sort a copied result array deterministically with product ID tie-breakers.
- Calculate filtered count, page size, total pages, normalized current page, start item, and end item.
- Slice only the current page of products.

Server/client component decisions for category filtering:

- Server: category route page, Breadcrumb, CategoryHeader, CategoryResultsHeader shell, ActiveFilters, EmptyProductState, Pagination, ProductGrid, ProductCard, ProductBadge.
- Client: ProductFilters, ProductSort, and MobileFilterDrawer only; they update URL parameters or control drawer behavior and do not store or filter product arrays. ProductCardActions remains the existing card-level client boundary.
- Desktop/mobile filter ID strategy: ProductFilters requires an `idPrefix`; desktop uses `desktop` and the drawer uses `mobile`, so form controls can coexist without duplicate DOM IDs.
- Scroll-to-results behavior: filter, sort, and pagination navigation uses `#category-results`; `globals.css` applies scroll margin so sticky headers do not cover the results heading.
- Next.js renders filtered category URLs on demand because server-side filtering depends on `searchParams`; clean category metadata and canonical URLs remain unfiltered.
- Query normalization handles invalid pages, unsupported sort/stock/rating values, negative prices, reversed price ranges, unknown brands, repeated parameters, and encoded input without redirecting or exposing errors.

Home JSON-LD is server-rendered through `src/components/seo/JsonLd` and currently includes accurate `WebSite`, `Organization`, and category `ItemList` entities. It uses the centralized site URL helper and does not include invented legal, rating, review, certification, shipping, return, social-profile, or address facts.

`src/app/sitemap.ts` uses the centralized site URL and central category/product data. It includes Home, public storefront information routes, all three category routes, and all 36 product routes. Account and transactional placeholder pages are handled cautiously.

`src/app/robots.ts` references the generated sitemap and disallows unfinished account/transactional paths: `/checkout`, `/orders`, `/profile`, `/cart`, `/wishlist`, `/login`, and `/register`.

Page-level `noindex` metadata is applied to:

- `src/app/cart/page.tsx`
- `src/app/checkout/page.tsx`
- `src/app/login/page.tsx`
- `src/app/register/page.tsx`
- `src/app/orders/page.tsx`
- `src/app/profile/page.tsx`
- `src/app/wishlist/page.tsx`

## Completed Features By Step

- Vite Step 5: Created page folders and page barrel exports in the source project.
- Vite Step 6: Configured React Router in the source project.
- Vite Step 7: Built shared responsive layout in the source project.
- Vite Step 8: Built responsive Home page and product display components in the source project.
- Vite Step 9: Built responsive Category page with URL-synced filters in the source project.
- ID tracking step: Added central stable UI IDs/storage keys and documented source structure.
- Next Migration Step 1: Established Next.js App Router route placeholders, migrated types/data/constants, and added SEO metadata foundations.
- Next Migration Step 2: Migrated the shared responsive storefront layout using Next.js Server/Client Component boundaries, Tailwind styling, centralized store contact constants, skip link, and floating WhatsApp button.
- Next Migration Step 3A: Built the server-rendered premium Home hero section with SEO metadata, stable IDs, responsive industrial visual, and Home CTAs.
- Next Migration Step 3B: Built the server-rendered Home category section and category cards, finalized the desktop Products / Parts dropdown and mobile accordion navigation, and added the initial `/our-network` route with metadata.
- Next Migration Step 3C: Built reusable product badge, product card, product grid, isolated product action demo buttons, centralized currency formatting, and the server-rendered Home featured products section.
- Next Migration Step 3D: Added the server-rendered bulk-order promotional banner, popular brands section derived from central product data, and Why Choose Us benefits section.
- Next Migration Step 3E: Added the final Home enquiry/update-interest section, isolated client-side demonstration form validation, safe server-rendered Home JSON-LD, dynamic sitemap, robots configuration, centralized public site URL helper, `.env.example`, and page-level noindex metadata for unfinished account/transactional routes.
- Next Migration Step 4A: Built the reusable server-rendered Breadcrumb, premium category header, category results toolbar, and server-rendered category page foundation using the existing ProductGrid/ProductCard components.
- Next Migration Step 4B: Added URL-synchronized brand, price, stock, rating, and sorting controls for category pages; filtering and sorting are parsed and applied on the server with active filter chips and empty-result handling.
- Next Migration Step 4C: Added URL-synchronized pagination, centralized category page size, accessible server-rendered Pagination, mobile/tablet filter drawer, desktop/mobile filter ID prefixes, and results-anchor navigation.
- Step 4C QA checkpoint: Browser-tested Home, category, placeholder, product, and not-found routes across mobile, tablet, laptop, and desktop viewports; centralized the storefront container at 1360px, removed the global 320px minimum width that caused a 320px horizontal scrollbar, kept category product grids to three columns beside the desktop filter sidebar, and added the stable footer ID.
- Next Migration Step 4D: Added category BreadcrumbList, CollectionPage, and safe ItemList structured data for clean category URLs; kept filtered/sorted/paginated category variants on clean canonicals with conservative `noindex, follow`; and documented category SEO/indexing behavior.
- Product Step 5A: Built the server-rendered product details foundation with exact product lookup, product-specific not-found UI, reusable breadcrumb, deterministic code-based ProductGallery placeholders, full-screen preview modal behavior, and temporary ProductInfo shell.

## Files That Should Not Be Renamed

Next app entry files:

- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/not-found.tsx`

Route-facing data files:

- `src/data/categories.ts`
- `src/data/products.ts`

Stable ID registry:

- `src/constants/identifiers.ts`
- `src/constants/store.ts`

Dynamic route folders should not be renamed unless route changes are deliberate and documented:

- `src/app/product/[id]`
- `src/app/category/[slug]`

Additional route folders that should not be renamed without documentation:

- `src/app/our-network`

## ID Rename Log

No ID renames have been performed.

If an ID must be renamed later, add:

- Old ID
- New ID
- Reason
- Date
- Files changed

## Current Build Status

`npm run build` and `npm run lint` pass after Product Step 5A.
