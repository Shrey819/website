import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};
export default function ProfilePage() {
  return (
    <div className="page-shell">
      <section className="placeholder-panel" aria-labelledby="profile-title">
        <span className="eyebrow">Migration Step 1</span>
        <h1 id="profile-title">Profile</h1>
        <p>Next.js placeholder route for customer profile details.</p>
      </section>
    </div>
  );
}

