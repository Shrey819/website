import Link from "next/link";
import { FaBroadcastTower, FaChevronRight, FaMicrochip, FaTachometerAlt } from "react-icons/fa";
import type { Category } from "@/types/category";

type CategoryCardProps = {
  category: Category;
  productCount: number;
};

export default function CategoryCard({ category, productCount }: CategoryCardProps) {
  return (
    <article
      id={`category-card-${category.slug}`}
      className="group grid min-h-full gap-5 rounded-xl border border-[var(--border)] bg-white p-5 shadow-[0_12px_28px_rgba(11,31,53,0.06)] transition hover:-translate-y-1 hover:border-[var(--blue)]/45 hover:shadow-[0_18px_38px_rgba(11,31,53,0.12)] focus-within:border-[var(--blue)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <CategoryVisual visualKey={category.visualKey} />

      <div className="grid gap-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h3 className="max-w-[15rem] text-xl font-black leading-tight text-[var(--navy)]">{category.name}</h3>
          <span className="rounded-full border border-[var(--blue)]/20 bg-[var(--blue)]/10 px-3 py-1 text-sm font-black text-[var(--blue-dark)]">
            {productCount} products
          </span>
        </div>
        <p className="text-sm leading-7 text-[var(--muted)]">{category.description}</p>
      </div>

      <ul className="grid gap-2" aria-label={`${category.name} examples`}>
        {category.highlights.map((highlight) => (
          <li key={highlight} className="flex items-center gap-2 text-sm font-bold text-[var(--foreground)]">
            <span className="size-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            {highlight}
          </li>
        ))}
      </ul>

      <Link
        className="mt-auto inline-flex min-h-11 items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-black text-[var(--navy)] transition hover:border-[var(--blue)] hover:bg-white hover:text-[var(--blue-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] motion-reduce:transition-none"
        href={`/category/${category.slug}`}
      >
        Explore Category
        <FaChevronRight aria-hidden="true" className="transition group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
      </Link>
    </article>
  );
}

function CategoryVisual({ visualKey }: { visualKey: Category["visualKey"] }) {
  const visual = {
    sensors: {
      icon: <FaBroadcastTower />,
      accentClass: "bg-[var(--blue)]",
      pattern: ["w-8", "w-14", "w-20"],
    },
    plcs: {
      icon: <FaMicrochip />,
      accentClass: "bg-[var(--navy)]",
      pattern: ["w-10", "w-10", "w-10"],
    },
    drives: {
      icon: <FaTachometerAlt />,
      accentClass: "bg-[var(--accent)]",
      pattern: ["w-6", "w-12", "w-[4.5rem]"],
    },
  }[visualKey];

  return (
    <div className="grid min-h-36 overflow-hidden rounded-lg border border-slate-200 bg-slate-50 p-4" aria-hidden="true">
      <div className="flex items-start justify-between gap-4">
        <span className="grid size-12 place-items-center rounded-lg bg-white text-xl text-[var(--blue)] shadow-sm">
          {visual.icon}
        </span>
        <span className="h-2 w-16 rounded-full bg-slate-200" />
      </div>
      <div className="mt-6 grid gap-2">
        {visual.pattern.map((widthClass, index) => (
          <span key={`${visualKey}-bar-${index + 1}`} className={`h-2 rounded-full ${widthClass} ${index === 1 ? visual.accentClass : "bg-slate-300"}`} />
        ))}
      </div>
      <div className="mt-4 grid grid-cols-5 gap-2">
        {Array.from({ length: 10 }, (_, index) => (
          <span key={`${visualKey}-terminal-${index + 1}`} className={index % 3 === 0 ? `h-5 rounded ${visual.accentClass}` : "h-5 rounded bg-white shadow-sm"} />
        ))}
      </div>
    </div>
  );
}
