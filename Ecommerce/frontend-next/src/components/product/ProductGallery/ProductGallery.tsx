"use client";

import { useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaExpand, FaTimes } from "react-icons/fa";
import ProductBadge from "@/components/product/ProductBadge";
import ProductVisual from "@/components/product/ProductVisual";
import { UI_IDS } from "@/constants/identifiers";
import type { Product, ProductGalleryItem } from "@/types/product";

type ProductGalleryProps = {
  product: Product;
  items: ProductGalleryItem[];
};

const focusableSelector = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

const getDiscountPercentage = (price: number, originalPrice?: number) => {
  if (!originalPrice || originalPrice <= price || originalPrice <= 0) {
    return null;
  }

  return Math.round(((originalPrice - price) / originalPrice) * 100);
};

export default function ProductGallery({ product, items }: ProductGalleryProps) {
  const [selectedKey, setSelectedKey] = useState(items[0]?.key ?? "");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const previewButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const selectedIndex = Math.max(0, items.findIndex((item) => item.key === selectedKey));
  const selectedItem = items[selectedIndex] ?? items[0];
  const discountPercentage = getDiscountPercentage(product.price, product.originalPrice);

  const selectAt = (index: number) => {
    const nextItem = items[(index + items.length) % items.length];
    if (nextItem) {
      setSelectedKey(nextItem.key);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    previewButtonRef.current?.focus();
  };

  useEffect(() => {
    if (!isModalOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key !== "Tab" || !modalRef.current) {
        return;
      }

      const focusableElements = Array.from(modalRef.current.querySelectorAll<HTMLElement>(focusableSelector));
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!firstElement || !lastElement) {
        return;
      }

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  if (!selectedItem) {
    return (
      <section id={UI_IDS.productGallery} className="rounded-xl border border-[var(--border)] bg-white p-4" aria-label="Product gallery">
        <ProductVisual
          product={product}
          item={{
            key: `${product.id}-fallback`,
            label: "Fallback view",
            description: "Illustrative fallback placeholder for this product.",
            variant: "front",
          }}
        />
      </section>
    );
  }

  return (
    <section id={UI_IDS.productGallery} className="grid gap-4" aria-labelledby="product-gallery-title">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="eyebrow">Illustrative gallery</p>
          <h2 id="product-gallery-title" className="text-xl font-black text-[var(--navy)]">
            Product Gallery
          </h2>
        </div>
        <span className="rounded-full border border-[var(--border)] bg-white px-3 py-1 text-sm font-black text-[var(--navy)]" aria-live="polite">
          {selectedIndex + 1} / {items.length}
        </span>
      </div>

      <div id={UI_IDS.productGalleryMain} className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-white p-3 shadow-[0_16px_36px_rgba(11,31,53,0.08)]">
        <ProductVisual product={product} item={selectedItem} />

        <div className="absolute left-5 top-5 z-10 flex flex-wrap gap-2">
          {!product.inStock ? (
            <ProductBadge variant="outOfStock">Out of Stock</ProductBadge>
          ) : discountPercentage ? (
            <ProductBadge variant="sale">-{discountPercentage}%</ProductBadge>
          ) : product.featured ? (
            <ProductBadge variant="featured">Featured</ProductBadge>
          ) : null}
        </div>

        <div className="absolute bottom-5 left-5 right-5 z-10 flex items-center justify-between gap-3">
          <div className="flex gap-2">
            <button className="gallery-control" type="button" aria-label="Show previous product visual" onClick={() => selectAt(selectedIndex - 1)}>
              <FaChevronLeft aria-hidden="true" />
            </button>
            <button className="gallery-control" type="button" aria-label="Show next product visual" onClick={() => selectAt(selectedIndex + 1)}>
              <FaChevronRight aria-hidden="true" />
            </button>
          </div>
          <button
            ref={previewButtonRef}
            className="gallery-control"
            type="button"
            aria-label={`Open full-screen preview for ${selectedItem.label}`}
            onClick={() => setIsModalOpen(true)}
          >
            <FaExpand aria-hidden="true" />
          </button>
        </div>
      </div>

      <div id={UI_IDS.productGalleryThumbnails} className="flex gap-3 overflow-x-auto pb-2" aria-label="Product visual thumbnails">
        {items.map((item, index) => {
          const isSelected = item.key === selectedItem.key;
          return (
            <button
              key={item.key}
              className={
                isSelected
                  ? "min-w-36 rounded-xl border-2 border-[var(--blue)] bg-white p-2 text-left shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]"
                  : "min-w-36 rounded-xl border border-[var(--border)] bg-white p-2 text-left shadow-sm transition hover:border-[var(--blue)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] motion-reduce:transition-none"
              }
              type="button"
              aria-label={`Show ${item.label} visual`}
              aria-pressed={isSelected}
              onClick={() => setSelectedKey(item.key)}
            >
              <ProductVisual product={product} item={item} compact />
              <span className="mt-2 block text-xs font-black text-[var(--navy)]">
                {index + 1}. {item.label}
              </span>
            </button>
          );
        })}
      </div>

      <p className="text-sm font-semibold leading-6 text-[var(--muted)]">
        Gallery visuals are illustrative placeholders generated from product data. Real local product images can replace them in a later catalogue step.
      </p>

      {isModalOpen ? (
        <div className="fixed inset-0 z-[80]">
          <button className="absolute inset-0 size-full bg-slate-950/70" type="button" aria-label="Close product gallery preview" onClick={closeModal} />
          <div
            id={UI_IDS.productGalleryModal}
            ref={modalRef}
            className="absolute inset-x-3 top-1/2 max-h-[92svh] -translate-y-1/2 overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:inset-x-8 lg:inset-x-[10vw]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-gallery-modal-title"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="eyebrow">Full-screen preview</p>
                <h2 id="product-gallery-modal-title" className="text-xl font-black text-[var(--navy)]">
                  {product.name}: {selectedItem.label}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                className="gallery-control"
                type="button"
                aria-label="Close full-screen product preview"
                onClick={closeModal}
              >
                <FaTimes aria-hidden="true" />
              </button>
            </div>
            <ProductVisual product={product} item={selectedItem} />
            <p className="mt-4 text-sm font-semibold leading-6 text-[var(--muted)]">{selectedItem.description}</p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
