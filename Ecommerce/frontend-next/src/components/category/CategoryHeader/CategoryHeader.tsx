import { FaBroadcastTower, FaMicrochip, FaTachometerAlt } from "react-icons/fa";
import { UI_IDS } from "@/constants/identifiers";
import type { Category } from "@/types/category";

type CategoryHeaderProps = {
  category: Category;
  productCount: number;
};

export default function CategoryHeader({ category, productCount }: CategoryHeaderProps) {
  return (
    <section
      id={UI_IDS.categoryHeader}
      className="grid gap-6 rounded-xl border border-[var(--border)] bg-white p-5 shadow-[0_14px_34px_rgba(11,31,53,0.08)] sm:p-7 lg:grid-cols-[1fr_0.82fr] lg:items-center lg:p-8"
      aria-labelledby="category-page-title"
    >
      <div className="grid gap-5">
        <div className="grid gap-3">
          <span className="eyebrow">Automation Parts</span>
          <h1 id="category-page-title" className="max-w-3xl text-4xl font-black leading-tight text-[var(--navy)] sm:text-5xl">
            {category.name}
          </h1>
          <p className="max-w-3xl text-base leading-8 text-[var(--muted)] sm:text-lg">{category.description}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <span className="rounded-full border border-[var(--blue)]/20 bg-[var(--blue)]/10 px-4 py-2 text-sm font-black text-[var(--blue-dark)]">
            {productCount} products
          </span>
          <span className="rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/15 px-4 py-2 text-sm font-black text-[#7a5200]">
            Catalogue category
          </span>
        </div>

        <ul className="grid gap-3 sm:grid-cols-3" aria-label={`${category.name} catalogue highlights`}>
          {category.highlights.map((highlight) => (
            <li key={highlight} className="flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 text-sm font-bold text-[var(--navy)]">
              <span className="size-1.5 rounded-full bg-[var(--blue)]" aria-hidden="true" />
              {highlight}
            </li>
          ))}
        </ul>
      </div>

      <CategoryVisual visualKey={category.visualKey} />
    </section>
  );
}

function CategoryVisual({ visualKey }: { visualKey: Category["visualKey"] }) {
  const visual = {
    sensors: {
      icon: <FaBroadcastTower />,
      label: "Detection",
      accent: "bg-[var(--blue)]",
      pattern: ["w-10", "w-20", "w-28"],
    },
    plcs: {
      icon: <FaMicrochip />,
      label: "Control",
      accent: "bg-[var(--navy)]",
      pattern: ["w-16", "w-16", "w-16"],
    },
    drives: {
      icon: <FaTachometerAlt />,
      label: "Motion",
      accent: "bg-[var(--accent)]",
      pattern: ["w-12", "w-24", "w-32"],
    },
  }[visualKey];

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-5" aria-hidden="true">
      <div className="grid min-h-72 gap-5">
        <div className="flex items-center justify-between gap-4">
          <span className="grid size-14 place-items-center rounded-xl bg-white text-2xl text-[var(--blue)] shadow-sm">
            {visual.icon}
          </span>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-black uppercase tracking-[0.12em] text-[var(--muted)] shadow-sm">
            {visual.label}
          </span>
        </div>

        <div className="grid grid-cols-[0.9fr_1.1fr] items-end gap-5">
          <div className="grid gap-3">
            <span className={`h-24 rounded-xl ${visual.accent}`} />
            {visual.pattern.map((widthClass, index) => (
              <span key={`${visualKey}-signal-${index + 1}`} className={`h-3 rounded-full ${widthClass} ${index === 1 ? visual.accent : "bg-slate-300"}`} />
            ))}
          </div>
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: 16 }, (_, index) => (
              <span key={`${visualKey}-io-${index + 1}`} className={index % 4 === 0 ? `h-9 rounded ${visual.accent}` : "h-9 rounded bg-white shadow-sm"} />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          <span className="h-1 rounded-full bg-slate-300" />
          <span className={`size-4 rounded-full ${visual.accent}`} />
          <span className="h-1 rounded-full bg-slate-300" />
        </div>
      </div>
    </div>
  );
}
