import Link from "next/link";
import { FaBolt, FaCogs, FaMicrochip, FaNetworkWired, FaSlidersH } from "react-icons/fa";
import { UI_IDS } from "@/constants/identifiers";
import { categories } from "@/data/categories";

const valuePoints = [
  "Wide automation-parts range",
  "Technical product information",
  "Bulk-order assistance",
];

export default function HeroSection() {
  const categorySummary = categories.map((category) => category.name).join(", ");

  return (
    <section
      id={UI_IDS.homeHero}
      className="grid items-center gap-8 rounded-xl border border-[var(--border)] bg-white p-5 shadow-[0_18px_45px_rgba(11,31,53,0.10)] sm:p-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:p-10"
      aria-labelledby="home-hero-title"
    >
      <div id={UI_IDS.homeHeroContent} className="grid gap-6">
        <div className="grid gap-4">
          <span className="eyebrow">Industrial automation e-commerce</span>
          <h1 id="home-hero-title" className="max-w-3xl text-balance text-[clamp(2.15rem,5vw,4.15rem)] font-black leading-[1.03] tracking-[-0.03em] text-[var(--navy)]">
            Industrial Automation Parts for Smarter, Reliable Operations
          </h1>
          <p className="max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
            Browse sensors, PLCs, drives and control-panel components for industrial automation requirements, with
            structured product information ready for technical buyers and maintenance teams.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link className="button-link min-h-12 px-5" href="/search">
            Browse Products
          </Link>
          <Link className="button-link min-h-12 bg-[var(--surface)] px-5 text-[var(--navy)] ring-1 ring-[var(--border)] hover:ring-[var(--blue)] focus-visible:ring-[var(--blue)]" href={`#${UI_IDS.homeCategories}`}>
            Explore Categories
          </Link>
        </div>

        <ul className="grid gap-3 sm:grid-cols-3" aria-label="Store value points">
          {valuePoints.map((point) => (
            <li key={point} className="flex min-h-14 items-center gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm font-bold text-[var(--navy)]">
              <span className="grid size-8 shrink-0 place-items-center rounded-md bg-white text-[var(--blue)] shadow-sm" aria-hidden="true">
                <FaBolt />
              </span>
              {point}
            </li>
          ))}
        </ul>

        <p className="text-sm text-[var(--muted)]">Current focus categories: {categorySummary}.</p>
      </div>

      <div id={UI_IDS.homeHeroVisual} className="relative min-w-0" aria-label="Industrial automation process illustration">
        <div className="absolute inset-4 rounded-full bg-[var(--blue)]/10 blur-3xl" aria-hidden="true" />
        <div className="relative grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 shadow-inner sm:p-5">
          <div className="grid gap-4 sm:grid-cols-[1fr_1.15fr]">
            <VisualCard title="Sensors" label="Field signals" icon={<FaSlidersH />} tone="blue" />
            <div className="grid rounded-lg border border-[var(--blue)]/30 bg-white p-4 shadow-sm">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <strong className="block text-sm text-[var(--navy)]">PLC Control</strong>
                  <span className="text-xs font-semibold text-[var(--muted)]">Logic and I/O coordination</span>
                </div>
                <span className="rounded-full bg-[var(--accent)]/15 px-2.5 py-1 text-xs font-black text-[#8a5a00]">Live bus</span>
              </div>
              <div className="grid grid-cols-4 gap-2" aria-hidden="true">
                {Array.from({ length: 12 }, (_, index) => (
                  <span key={`io-${index + 1}`} className={index % 3 === 0 ? "h-7 rounded bg-[var(--blue)]" : "h-7 rounded bg-slate-200"} />
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3" aria-hidden="true">
            <span className="h-1 rounded-full bg-[var(--blue)]/40" />
            <FaNetworkWired className="text-xl text-[var(--blue)]" />
            <span className="h-1 rounded-full bg-[var(--blue)]/40" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <VisualCard title="Motor Drives" label="Speed and torque control" icon={<FaCogs />} tone="orange" />
            <VisualCard title="Connected Process" label="Production visibility" icon={<FaMicrochip />} tone="navy" />
          </div>
        </div>
      </div>
    </section>
  );
}

function VisualCard({
  title,
  label,
  icon,
  tone,
}: {
  title: string;
  label: string;
  icon: React.ReactNode;
  tone: "blue" | "orange" | "navy";
}) {
  const toneClass = {
    blue: "bg-[var(--blue)]/10 text-[var(--blue)]",
    orange: "bg-[var(--accent)]/15 text-[#9a6500]",
    navy: "bg-[var(--navy)] text-white",
  }[tone];

  return (
    <article className="grid min-h-36 content-between rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <span className={`grid size-11 place-items-center rounded-lg text-lg ${toneClass}`} aria-hidden="true">
        {icon}
      </span>
      <div>
        <h2 className="text-base font-black text-[var(--navy)]">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{label}</p>
      </div>
    </article>
  );
}
