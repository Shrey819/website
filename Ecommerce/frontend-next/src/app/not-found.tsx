import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-shell">
      <section className="placeholder-panel" aria-labelledby="not-found-title">
        <span className="eyebrow">Not found</span>
        <h1 id="not-found-title">Page Not Found</h1>
        <p>The requested automation parts page does not exist in the migrated Next.js route map.</p>
        <div className="link-row">
          <Link href="/">Home</Link>
          <Link className="secondary-link" href="/search">Search products</Link>
        </div>
      </section>
    </div>
  );
}

