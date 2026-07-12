import type { Product, ProductGalleryItem } from "@/types/product";

type ProductVisualProps = {
  product: Product;
  item: ProductGalleryItem;
  compact?: boolean;
};

const categoryTone: Record<string, {
  accent: string;
  soft: string;
  text: string;
  border: string;
}> = {
  sensors: {
    accent: "bg-[var(--blue)]",
    soft: "bg-blue-100",
    text: "text-[var(--blue-dark)]",
    border: "border-[var(--blue)]/25",
  },
  plcs: {
    accent: "bg-[var(--navy)]",
    soft: "bg-slate-200",
    text: "text-[var(--navy)]",
    border: "border-[var(--navy)]/20",
  },
  drives: {
    accent: "bg-[var(--accent)]",
    soft: "bg-amber-100",
    text: "text-[#7a5200]",
    border: "border-[var(--accent)]/35",
  },
};

type Tone = (typeof categoryTone)[keyof typeof categoryTone];

export default function ProductVisual({ product, item, compact = false }: ProductVisualProps) {
  const tone = categoryTone[product.categorySlug] ?? categoryTone.sensors;

  return (
    <div
      className={`relative grid overflow-hidden rounded-xl border ${tone.border} bg-white ${compact ? "min-h-28 p-3" : "min-h-[22rem] p-5 sm:min-h-[26rem]"}`}
      aria-label={`${product.name} ${item.label} illustrative placeholder`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(29,117,189,0.10),transparent_34%),linear-gradient(135deg,rgba(245,248,251,0.95),rgba(255,255,255,0.45))]" aria-hidden="true" />
      <div className="relative z-10 grid gap-4">
        <div className="flex items-start justify-between gap-3">
          <span className={`rounded-lg ${tone.soft} px-3 py-1 text-xs font-black uppercase tracking-[0.08em] ${tone.text}`}>
            {product.image}
          </span>
          <span className="rounded-lg bg-white/80 px-3 py-1 text-xs font-black text-[var(--muted)] shadow-sm">
            {item.label}
          </span>
        </div>

        {item.variant === "front" ? <FrontView product={product} compact={compact} tone={tone} /> : null}
        {item.variant === "detail" ? <DetailView product={product} compact={compact} tone={tone} /> : null}
        {item.variant === "context" ? <ContextView product={product} compact={compact} tone={tone} /> : null}
      </div>
    </div>
  );
}

function FrontView({ product, compact, tone }: { product: Product; compact: boolean; tone: Tone }) {
  return (
    <div className={`grid items-center gap-4 ${compact ? "grid-cols-[0.9fr_1.1fr]" : "grid-cols-[0.9fr_1.1fr] py-5"}`} aria-hidden="true">
      <div className={`grid place-items-center rounded-2xl ${tone.accent} ${compact ? "min-h-16" : "min-h-48"}`}>
        <span className="rounded-xl bg-white/95 px-4 py-3 text-sm font-black text-[var(--navy)] shadow-sm">{product.brand.slice(0, 3).toUpperCase()}</span>
      </div>
      <div className="grid gap-3">
        <span className={`${compact ? "h-4" : "h-7"} rounded-full ${tone.accent}`} />
        <span className={`${compact ? "h-3" : "h-5"} rounded-full bg-slate-200`} />
        <span className={`${compact ? "h-3 w-3/4" : "h-5 w-3/4"} rounded-full bg-slate-200`} />
        <div className={`grid grid-cols-4 gap-2 ${compact ? "mt-1" : "mt-4"}`}>
          {Array.from({ length: compact ? 4 : 8 }, (_, index) => (
            <span key={`${product.id}-front-port-${index + 1}`} className={`${compact ? "h-5" : "h-9"} rounded-md ${index % 3 === 0 ? tone.accent : "bg-slate-100"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

function DetailView({ product, compact, tone }: { product: Product; compact: boolean; tone: Tone }) {
  return (
    <div className={`grid gap-4 ${compact ? "" : "py-5"}`} aria-hidden="true">
      <div className="grid grid-cols-6 gap-2">
        {Array.from({ length: compact ? 12 : 24 }, (_, index) => (
          <span key={`${product.id}-terminal-${index + 1}`} className={`${compact ? "h-5" : "h-10"} rounded-md ${index % 4 === 0 ? tone.accent : "bg-slate-100 shadow-sm"}`} />
        ))}
      </div>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <span className="h-1 rounded-full bg-slate-300" />
        <span className={`grid ${compact ? "size-8" : "size-14"} place-items-center rounded-full ${tone.accent} text-xs font-black text-white`}>I/O</span>
        <span className="h-1 rounded-full bg-slate-300" />
      </div>
    </div>
  );
}

function ContextView({ product, compact, tone }: { product: Product; compact: boolean; tone: Tone }) {
  return (
    <div className={`grid gap-4 ${compact ? "" : "py-5"}`} aria-hidden="true">
      <div className={`grid grid-cols-3 gap-3 ${compact ? "min-h-16" : "min-h-52"}`}>
        <span className={`rounded-xl ${tone.soft}`} />
        <span className={`rounded-xl ${tone.accent}`} />
        <span className="rounded-xl bg-slate-100" />
      </div>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <span className="h-1 rounded-full bg-slate-300" />
        <span className="rounded-full border border-[var(--border)] bg-white px-3 py-1 text-xs font-black text-[var(--navy)]">{product.categorySlug.toUpperCase()}</span>
        <span className="h-1 rounded-full bg-slate-300" />
      </div>
    </div>
  );
}
