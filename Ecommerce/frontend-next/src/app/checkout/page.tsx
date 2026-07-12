import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};
export default function CheckoutPage() {
  return (
    <div className="page-shell">
      <section className="placeholder-panel" aria-labelledby="checkout-title">
        <span className="eyebrow">Migration Step 1</span>
        <h1 id="checkout-title">Checkout</h1>
        <p>Next.js placeholder route for checkout.</p>
      </section>
    </div>
  );
}

