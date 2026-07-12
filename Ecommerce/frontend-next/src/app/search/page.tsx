import Link from "next/link";
import { products } from "@/data/products";

export default function SearchPage() {
  return (
    <div className="page-shell">
      <section className="placeholder-panel" aria-labelledby="search-title">
        <span className="eyebrow">Migration Step 1</span>
        <h1 id="search-title">Search</h1>
        <p>Next.js placeholder route for searching {products.length} migrated automation products.</p>
        <div className="link-row">
          <Link href="/category/sensors">Sensors</Link>
          <Link href="/category/plcs">PLCs</Link>
          <Link href="/category/drives">Drives</Link>
        </div>
      </section>
    </div>
  );
}

