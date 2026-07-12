import type { Metadata } from "next";
import BenefitsSection from "@/components/home/BenefitsSection";
import BrandsSection from "@/components/home/BrandsSection";
import CategorySection from "@/components/home/CategorySection";
import EnquirySection from "@/components/home/EnquirySection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import HeroSection from "@/components/home/HeroSection";
import PromoBanner from "@/components/home/PromoBanner";
import JsonLd from "@/components/seo/JsonLd";
import { UI_IDS } from "@/constants/identifiers";
import { STORE_CONFIG } from "@/constants/store";
import { categories } from "@/data/categories";
import { absoluteUrl, getSiteUrl } from "@/utils/siteUrl";

export const metadata: Metadata = {
  title: "Industrial Automation Parts Store",
  description:
    "Browse industrial automation parts including sensors, PLCs and drives for maintenance, controls and production requirements.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Industrial Automation Parts Store",
    description:
      "Browse industrial automation parts including sensors, PLCs and drives for maintenance, controls and production requirements.",
  },
};

export default function HomePage() {
  const siteUrl = getSiteUrl();
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: STORE_CONFIG.name,
      url: siteUrl,
      description:
        "Industrial automation parts storefront for sensors, PLCs, drives and control-panel components.",
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: STORE_CONFIG.name,
      url: siteUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "@id": `${siteUrl}/#home-categories`,
      name: "Automation parts categories",
      itemListElement: categories.map((category, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@id": absoluteUrl(`/category/${category.slug}`),
          url: absoluteUrl(`/category/${category.slug}`),
          name: category.name,
          description: category.description,
        },
      })),
    },
  ];

  return (
    <div id={UI_IDS.homePage} className="page-shell">
      <JsonLd data={structuredData} />
      <HeroSection />
      <CategorySection />
      <FeaturedProducts />
      <PromoBanner />
      <BrandsSection />
      <BenefitsSection />
      <EnquirySection />
    </div>
  );
}
