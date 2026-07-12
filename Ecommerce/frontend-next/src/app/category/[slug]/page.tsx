import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ActiveFilters from "@/components/category/ActiveFilters";
import CategoryHeader from "@/components/category/CategoryHeader";
import CategoryResultsHeader from "@/components/category/CategoryResultsHeader";
import EmptyProductState from "@/components/category/EmptyProductState";
import MobileFilterDrawer from "@/components/category/MobileFilterDrawer";
import Pagination from "@/components/category/Pagination";
import ProductFilters from "@/components/category/ProductFilters";
import Breadcrumb from "@/components/navigation/Breadcrumb";
import ProductGrid from "@/components/product/ProductGrid";
import JsonLd from "@/components/seo/JsonLd";
import { UI_IDS } from "@/constants/identifiers";
import { NAVIGATION_LABELS } from "@/constants/store";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import {
  applyCategoryFilters,
  buildCategoryHref,
  getActiveFilterChips,
  getBrandOptions,
  getCategoryPriceBounds,
  getPaginationState,
  paginateProducts,
  parseCategoryFilters,
  sortCategoryProducts,
  type RawSearchParams,
} from "@/utils/categoryFilters";
import { absoluteUrl } from "@/utils/siteUrl";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<RawSearchParams>;
};

const categoryQueryKeys = ["brands", "minPrice", "maxPrice", "stock", "rating", "sort", "page"] as const;

const firstQueryValue = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

const hasNoindexQuery = (searchParams: RawSearchParams) =>
  categoryQueryKeys.some((key) => {
    const value = searchParams[key];

    if (value === undefined) {
      return false;
    }

    if (key === "page") {
      return firstQueryValue(value) !== "1";
    }

    if (key === "sort") {
      return firstQueryValue(value) !== "relevance";
    }

    return true;
  }) ||
  Object.keys(searchParams).some((key) => {
    if (categoryQueryKeys.includes(key as (typeof categoryQueryKeys)[number])) {
      return false;
    }

    const value = searchParams[key];
    const values = Array.isArray(value) ? value : value ? [value] : [];
    return values.some((item) => item.trim() !== "");
  });

const getCategoryStructuredData = (
  category: (typeof categories)[number],
  categoryProducts: typeof products,
  breadcrumbItems: { label: string; href?: string }[],
  includeCollectionData: boolean,
) => {
  const canonicalUrl = absoluteUrl(`/category/${category.slug}`);
  const itemListId = `${canonicalUrl}#item-list`;
  const breadcrumbList = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${canonicalUrl}#breadcrumb`,
    itemListElement: breadcrumbItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href ?? `/category/${category.slug}`),
    })),
  };

  if (!includeCollectionData) {
    return [breadcrumbList];
  }

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": itemListId,
    name: `${category.name} products`,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: categoryProducts.length,
    itemListElement: categoryProducts.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: product.name,
      url: absoluteUrl(`/product/${product.id}`),
    })),
  };

  const collectionPage = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${canonicalUrl}#collection`,
    name: category.name,
    description: category.description,
    url: canonicalUrl,
    mainEntity: {
      "@id": itemListId,
    },
  };

  return [breadcrumbList, collectionPage, itemList];
};

export function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({ params, searchParams }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const rawSearchParams = (await searchParams) ?? {};
  const category = categories.find((item) => item.slug === slug);

  if (!category) {
    return {
      title: "Category Not Found",
    };
  }

  const shouldNoindex = hasNoindexQuery(rawSearchParams);

  return {
    title: category.name,
    description: category.description,
    robots: {
      index: !shouldNoindex,
      follow: true,
    },
    alternates: {
      canonical: `/category/${category.slug}`,
    },
    openGraph: {
      title: category.name,
      description: category.description,
      type: "website",
      url: `/category/${category.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: category.name,
      description: category.description,
    },
  };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { slug } = await params;
  const rawSearchParams = (await searchParams) ?? {};
  const category = categories.find((item) => item.slug === slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = products.filter((product) => product.categorySlug === category.slug);
  const brandOptions = getBrandOptions(categoryProducts);
  const priceBounds = getCategoryPriceBounds(categoryProducts);
  const filters = parseCategoryFilters(rawSearchParams, brandOptions);
  const filteredProducts = applyCategoryFilters(categoryProducts, filters);
  const sortedProducts = sortCategoryProducts(filteredProducts, filters.sort);
  const pagination = getPaginationState(sortedProducts.length, filters.page);
  const normalizedFilters = { ...filters, page: pagination.currentPage };
  const paginatedProducts = paginateProducts(sortedProducts, pagination);
  const activeFilterChips = getActiveFilterChips(category.slug, normalizedFilters);
  const cleanCategoryHref = buildCategoryHref(category.slug, {});
  const includeCollectionStructuredData = !hasNoindexQuery(rawSearchParams);
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: NAVIGATION_LABELS.productsParts, href: "/search" },
    { label: category.name },
  ];
  const structuredData = getCategoryStructuredData(
    category,
    sortCategoryProducts(categoryProducts, "relevance"),
    breadcrumbItems,
    includeCollectionStructuredData,
  );

  return (
    <div id={UI_IDS.categoryPage} className="page-shell">
      <JsonLd data={structuredData} />
      <Breadcrumb items={breadcrumbItems} />
      <CategoryHeader category={category} productCount={categoryProducts.length} />
      <ActiveFilters chips={activeFilterChips} clearHref={cleanCategoryHref} />
      <div className="grid gap-5 lg:grid-cols-[18rem_1fr] lg:items-start">
        <aside id={UI_IDS.categoryFilters} className="hidden lg:block" aria-label="Product filters">
          <ProductFilters
            key={buildCategoryHref(category.slug, normalizedFilters)}
            categorySlug={category.slug}
            brandOptions={brandOptions}
            priceBounds={priceBounds}
            currentFilters={normalizedFilters}
            idPrefix="desktop"
          />
        </aside>
        <div className="grid gap-5">
          <MobileFilterDrawer
            categorySlug={category.slug}
            brandOptions={brandOptions}
            priceBounds={priceBounds}
            currentFilters={normalizedFilters}
            activeFilterCount={activeFilterChips.length}
          />
          <CategoryResultsHeader
            categoryName={category.name}
            filteredCount={filteredProducts.length}
            totalCount={categoryProducts.length}
            startItem={pagination.startItem}
            endItem={pagination.endItem}
            categorySlug={category.slug}
            currentFilters={normalizedFilters}
          />
          {paginatedProducts.length > 0 ? (
            <>
              <ProductGrid id={UI_IDS.categoryProductGrid} products={paginatedProducts} variant="category" ariaLabelledBy="category-results-title" />
              <Pagination categorySlug={category.slug} filters={normalizedFilters} pagination={pagination} />
            </>
          ) : (
            <EmptyProductState categoryHref={cleanCategoryHref} />
          )}
        </div>
      </div>
    </div>
  );
}
