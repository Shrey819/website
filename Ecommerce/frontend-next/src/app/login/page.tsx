import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};
export default function LoginPage() {
  return (
    <div className="page-shell">
      <section className="placeholder-panel" aria-labelledby="login-title">
        <span className="eyebrow">Migration Step 1</span>
        <h1 id="login-title">Login</h1>
        <p>Next.js placeholder route for customer login.</p>
      </section>
    </div>
  );
}

