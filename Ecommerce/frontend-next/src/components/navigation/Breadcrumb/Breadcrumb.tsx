import Link from "next/link";
import { UI_IDS } from "@/constants/identifiers";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
  id?: string;
};

export default function Breadcrumb({ items, id = UI_IDS.categoryBreadcrumb }: BreadcrumbProps) {
  return (
    <nav id={id} className="overflow-x-auto pb-1" aria-label="Breadcrumb">
      <ol className="flex min-w-0 flex-wrap items-center gap-2 text-sm font-bold text-[var(--muted)]">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;
          const itemKey = item.href ?? item.label;

          return (
            <li key={itemKey} className="flex min-w-0 items-center gap-2">
              {index > 0 ? (
                <span className="text-slate-400" aria-hidden="true">
                  /
                </span>
              ) : null}
              {item.href && !isCurrent ? (
                <Link
                  className="rounded-sm text-[var(--blue-dark)] transition hover:text-[var(--blue)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] motion-reduce:transition-none"
                  href={item.href}
                >
                  {item.label}
                </Link>
              ) : (
                <span className="min-w-0 truncate text-[var(--foreground)]" aria-current={isCurrent ? "page" : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
