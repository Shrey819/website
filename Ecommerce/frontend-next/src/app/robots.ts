import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/utils/siteUrl";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/checkout", "/orders", "/profile", "/cart", "/wishlist", "/login", "/register"],
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
