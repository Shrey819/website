import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};
export default function OrdersPage() {
  return (
    <div className="page-shell">
      <section className="placeholder-panel" aria-labelledby="orders-title">
        <span className="eyebrow">Migration Step 1</span>
        <h1 id="orders-title">Orders</h1>
        <p>Next.js placeholder route for order history and tracking.</p>
      </section>
    </div>
  );
}

