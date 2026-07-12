import Link from "next/link";
import { FaClipboardList, FaCogs, FaSearch } from "react-icons/fa";
import { UI_IDS } from "@/constants/identifiers";

const supportPoints = [
  { label: "Multi-product enquiries", icon: <FaClipboardList /> },
  { label: "Project requirement support", icon: <FaCogs /> },
  { label: "Product selection assistance", icon: <FaSearch /> },
];

export default function PromoBanner() {
  return (
    <section
      id={UI_IDS.promoBanner}
      className="overflow-hidden rounded-xl bg-[var(--navy)] text-white shadow-[0_18px_45px_rgba(11,31,53,0.16)]"
      aria-labelledby="promo-banner-title"
    >
      <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[1fr_0.78fr] lg:items-center lg:p-10">
        <div className="grid gap-5">
          <span className="text-xs font-black uppercase tracking-[0.12em] text-[#9bd4ff]">Bulk automation requirements</span>
          <div className="grid gap-3">
            <h2 id="promo-banner-title" className="max-w-3xl text-3xl font-black leading-tight text-white sm:text-4xl">
              Planning a multi-part automation purchase?
            </h2>
            <p className="max-w-3xl text-base leading-8 text-slate-200">
              Share your project, maintenance or purchasing requirements for sensors, PLC controls, drives and related
              parts so the team can respond with a focused bulk-order enquiry path.
            </p>
          </div>

          <ul className="grid gap-3 sm:grid-cols-3" aria-label="Bulk enquiry support points">
            {supportPoints.map((point) => (
              <li key={point.label} className="flex items-center gap-3 rounded-lg border border-white/15 bg-white/8 p-3 text-sm font-bold">
                <span className="grid size-9 shrink-0 place-items-center rounded-md bg-white/12 text-[#f5c66b]" aria-hidden="true">
                  {point.icon}
                </span>
                {point.label}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3">
            <Link
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[var(--accent)] px-5 text-sm font-black text-[var(--navy)] transition hover:bg-[#ffc55f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
              href="/contact?type=bulk-order"
            >
              Request a Bulk Quote
            </Link>
            <Link
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/25 bg-white/10 px-5 text-sm font-black text-white transition hover:bg-white/16 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
              href="/search"
            >
              Browse All Products
            </Link>
          </div>
        </div>

        <div className="relative min-h-64 rounded-xl border border-white/15 bg-white/8 p-5" aria-hidden="true">
          <div className="grid h-full gap-4">
            <div className="flex items-center justify-between gap-4">
              <span className="h-3 w-24 rounded-full bg-[#9bd4ff]" />
              <span className="h-3 w-14 rounded-full bg-[var(--accent)]" />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {Array.from({ length: 16 }, (_, index) => (
                <span key={`bulk-node-${index + 1}`} className={index % 5 === 0 ? "h-12 rounded-lg bg-[var(--accent)]" : "h-12 rounded-lg bg-white/18"} />
              ))}
            </div>
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
              <span className="h-1 rounded-full bg-white/20" />
              <span className="grid size-12 place-items-center rounded-full border border-white/20 bg-white/12 text-lg font-black">
                RFQ
              </span>
              <span className="h-1 rounded-full bg-white/20" />
            </div>
            <div className="grid gap-2">
              <span className="h-3 rounded-full bg-white/20" />
              <span className="h-3 w-4/5 rounded-full bg-white/20" />
              <span className="h-3 w-2/3 rounded-full bg-white/20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
