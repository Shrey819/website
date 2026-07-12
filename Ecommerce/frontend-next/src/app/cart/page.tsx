import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};
export default function CartPage() {
  return (
    <div className="page-shell">
      <section className="placeholder-panel" aria-labelledby="cart-title">
        <span className="eyebrow">Migration Step 1</span>
        <h1 id="cart-title">Cart</h1>
        <p>Next.js placeholder route for the shopping cart.</p>
      </section>
    </div>
  );
}

