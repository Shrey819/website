import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/navigation/Breadcrumb";
import ProductGallery from "@/components/product/ProductGallery";
import { UI_IDS } from "@/constants/identifiers";
import { NAVIGATION_LABELS } from "@/constants/store";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { getProductGallery } from "@/utils/productGallery";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

const productIdPattern = /^p-\d{4}$/;

const findProductById = (id: string) => {
  if (!productIdPattern.test(id)) {
    return null;
  }

  return products.find((item) => item.id === id) ?? null;
};

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = findProductById(id);

  if (!product) {
    return {
      title: "Product Not Found",
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  const description = `${product.brand} ${product.sku}: ${product.shortDescription}`;

  return {
    title: product.name,
    description,
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: `/product/${product.id}`,
    },
    openGraph: {
      title: product.name,
      description,
      type: "website",
      url: `/product/${product.id}`,
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = findProductById(id);

  if (!product) {
    notFound();
  }

  const category = categories.find((item) => item.slug === product.categorySlug);
  const galleryItems = getProductGallery(product);
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: NAVIGATION_LABELS.productsParts, href: "/search" },
    { label: product.category, href: `/category/${product.categorySlug}` },
    { label: product.name },
  ];

  return (
    <div id={UI_IDS.productPage} className="page-shell">
      <Breadcrumb id={UI_IDS.productBreadcrumb} items={breadcrumbItems} />

      <section id={UI_IDS.productMain} className="grid gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(20rem,0.92fr)] lg:items-start" aria-labelledby="product-title">
        <ProductGallery product={product} items={galleryItems} />

        <aside id={UI_IDS.productInfo} className="grid gap-5 rounded-2xl border border-[var(--border)] bg-white p-5 shadow-[0_16px_36px_rgba(11,31,53,0.08)] sm:p-6 lg:sticky lg:top-36">
          <div className="grid gap-3">
            <span className="eyebrow">{product.brand}</span>
            <h1 id="product-title" className="text-3xl font-black leading-tight text-[var(--navy)] sm:text-4xl">
              {product.name}
            </h1>
            <p className="text-base leading-7 text-[var(--muted)]">{product.shortDescription}</p>
          </div>

          <dl className="grid gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <dt className="font-black text-[var(--navy)]">SKU / model</dt>
              <dd className="font-semibold text-[var(--foreground)]">{product.sku}</dd>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <dt className="font-black text-[var(--navy)]">Category</dt>
              <dd>
                <Link className="font-semibold text-[var(--blue-dark)] hover:text-[var(--blue)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]" href={`/category/${product.categorySlug}`}>
                  {category?.name ?? product.category}
                </Link>
              </dd>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <dt className="font-black text-[var(--navy)]">Stock status</dt>
              <dd className={product.inStock ? "font-black text-emerald-700" : "font-black text-slate-600"}>
                {product.inStock ? "In Stock" : "Out of Stock"}
              </dd>
            </div>
          </dl>

          <div className="rounded-xl border border-dashed border-[var(--border)] bg-white p-4">
            <p className="text-sm font-semibold leading-7 text-[var(--muted)]">
              Additional pricing, quantity, delivery, specifications, reviews and related-product details will be added in later product steps.
            </p>
          </div>
        </aside>
      </section>
    </div>
  );
}
