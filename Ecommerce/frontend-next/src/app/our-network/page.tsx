import type { Metadata } from "next";
import Link from "next/link";
import { UI_IDS } from "@/constants/identifiers";

export const metadata: Metadata = {
  title: "Our Network",
  description:
    "Learn about the future service, distribution and business network information for Automation Parts Store.",
  alternates: {
    canonical: "/our-network",
  },
  openGraph: {
    title: "Our Network",
    description:
      "Future service, distribution and business network information for Automation Parts Store.",
    type: "website",
  },
};

export default function OurNetworkPage() {
  return (
    <div id={UI_IDS.ourNetworkPage} className="page-shell">
      <section className="placeholder-panel" aria-labelledby="our-network-title">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm font-bold text-[var(--muted)]">
            <li>
              <Link className="text-[var(--blue-dark)] hover:text-[var(--blue)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]" href="/">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">Our Network</li>
          </ol>
        </nav>

        <span className="eyebrow">Service and distribution</span>
        <h1 id="our-network-title">Our Network</h1>
        <p>
          This page will show the company&apos;s service, distribution and business network as verified location and
          partner information becomes available.
        </p>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
          <p className="text-sm leading-7">
            Future content can include regional service coverage, distribution support, pickup or dispatch points, and
            business contact details.
          </p>
        </div>
        <div className="link-row">
          <Link href="/">Back to Home</Link>
          <Link className="secondary-link" href="/contact">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
