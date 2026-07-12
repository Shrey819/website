import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};
export default function RegisterPage() {
  return (
    <div className="page-shell">
      <section className="placeholder-panel" aria-labelledby="register-title">
        <span className="eyebrow">Migration Step 1</span>
        <h1 id="register-title">Register</h1>
        <p>Next.js placeholder route for account registration.</p>
      </section>
    </div>
  );
}

