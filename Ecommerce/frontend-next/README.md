# Automation Parts Store - Next.js Frontend

This is the active SEO-friendly frontend for the automation parts e-commerce project.

The previous Vite React app at `D:\website_bulding\Ecommerce\frontend` is now treated as the read-only migration source. New frontend work should happen in `D:\website_bulding\Ecommerce\frontend-next`.

## Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4 via the existing Next.js setup

## Getting Started

Install dependencies if needed:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run lint:

```bash
npm run lint
```

## Environment

Create a local `.env.local` when needed:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

`NEXT_PUBLIC_SITE_URL` is used for metadata, JSON-LD, `sitemap.xml`, and `robots.txt`. Configure the production domain before deployment so generated absolute URLs use the live site.

## Migration Status

Migration Step 1 is complete:

- App Router route placeholders exist for all current storefront routes.
- Product and category dynamic routes use typed mock data.
- Product and category static params are generated from data.
- Product and category pages have dynamic metadata.
- Global metadata, Open Graph, Twitter card, robots defaults, and metadata base are configured.
- Source `types`, `data`, and `constants/identifiers.ts` were migrated.

The full visual frontend has not been migrated yet.

Migration Step 2 is complete:

- Shared responsive storefront layout is migrated for Next.js.
- TopBar, Header, SearchBar, desktop Navbar, MobileMenu, Footer, and floating WhatsApp button are implemented.
- Contact placeholders are centralized in `src/constants/store.ts`.
- Search navigation uses Next.js `useRouter`.
- Active navigation uses Next.js `usePathname`.
- No React Router is used.

Home migration through Step 3E is complete. Category detail visuals, Product detail visuals, Search results, Cart, Wishlist, authentication, checkout, and backend integrations are still future migration steps.

The Home enquiry/update-interest form currently performs client-side demonstration validation only. It does not submit to a backend, send email, store data, or create a subscription.

## Routes

- `/`
- `/product/[id]`
- `/category/[slug]`
- `/cart`
- `/checkout`
- `/login`
- `/register`
- `/wishlist`
- `/orders`
- `/profile`
- `/contact`
- `/about`
- `/search`

Generated SEO routes:

- `/sitemap.xml`
- `/robots.txt`

## Stable Data and IDs

Preserved from the source app:

- 36 products
- Product IDs `p-1001` through `p-3012`
- Category slugs `sensors`, `plcs`, `drives`
- Storage keys and stable UI IDs in `src/constants/identifiers.ts`

See `PROJECT_STRUCTURE.md` for the full structure and ID tracking rules.
