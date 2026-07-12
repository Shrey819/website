"use client";

import { useId, useState } from "react";
import { FaHeart, FaShoppingCart } from "react-icons/fa";

type ProductCardActionsProps = {
  productName: string;
  inStock: boolean;
};

export default function ProductCardActions({ productName, inStock }: ProductCardActionsProps) {
  const [message, setMessage] = useState("");
  const statusId = useId();

  const showFeedback = (action: "cart" | "wishlist") => {
    setMessage(
      action === "cart"
        ? `${productName} cart demo selected. Persistent cart state is not connected yet.`
        : `${productName} wishlist demo selected. Persistent wishlist state is not connected yet.`,
    );
  };

  return (
    <div className="grid gap-2">
      <div className="grid grid-cols-[1fr_auto] gap-2">
        <button
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[var(--blue)] px-3 text-sm font-black text-white transition hover:bg-[var(--blue-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600 motion-reduce:transition-none"
          type="button"
          disabled={!inStock}
          aria-describedby={statusId}
          onClick={() => showFeedback("cart")}
        >
          <FaShoppingCart aria-hidden="true" />
          Add to Cart
        </button>
        <button
          className="grid size-11 place-items-center rounded-lg border border-[var(--border)] bg-white text-[var(--navy)] transition hover:border-[var(--blue)] hover:text-[var(--blue)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] motion-reduce:transition-none"
          type="button"
          aria-label={`Demo wishlist action for ${productName}`}
          aria-describedby={statusId}
          onClick={() => showFeedback("wishlist")}
        >
          <FaHeart aria-hidden="true" />
        </button>
      </div>
      <p id={statusId} className="min-h-5 text-xs font-semibold leading-5 text-[var(--muted)]" aria-live="polite">
        {message}
      </p>
    </div>
  );
}
