import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};
export default function WishlistPage() {
  return (
    <div className="page-shell">
      <section className="placeholder-panel" aria-labelledby="wishlist-title">
        <span className="eyebrow">Migration Step 1</span>
        <h1 id="wishlist-title">Wishlist</h1>
        <p>Next.js placeholder route for saved automation parts.</p>
      </section>
    </div>
  );
}

