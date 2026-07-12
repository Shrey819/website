import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { absoluteUrl } from "@/utils/siteUrl";

const lastModified = new Date("2026-07-12");

const publicStaticRoutes = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/search", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/about", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/our-network", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/cart", priority: 0.2, changeFrequency: "monthly" as const },
  { path: "/wishlist", priority: 0.2, changeFrequency: "monthly" as const },
  { path: "/login", priority: 0.1, changeFrequency: "yearly" as const },
  { path: "/register", priority: 0.1, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = publicStaticRoutes.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const categoryRoutes = categories.map((category) => ({
    url: absoluteUrl(`/category/${category.slug}`),
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const productRoutes = products.map((product) => ({
    url: absoluteUrl(`/product/${product.id}`),
    lastModified: new Date(product.createdAt),
    changeFrequency: "monthly" as const,
    priority: product.featured ? 0.75 : 0.65,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
