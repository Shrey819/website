import type { Metadata } from "next";
import StorefrontLayout from "@/components/layout/StorefrontLayout";
import { getSiteUrl } from "@/utils/siteUrl";
import "./globals.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Automation Parts Store",
    template: "%s | Automation Parts Store",
  },
  description:
    "SEO-friendly industrial automation parts storefront for sensors, PLCs, drives, motors, and control-panel components.",
  openGraph: {
    type: "website",
    siteName: "Automation Parts Store",
    title: "Automation Parts Store",
    description:
      "Industrial automation parts storefront for sensors, PLCs, drives, motors, and control-panel components.",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Automation Parts Store",
    description:
      "Industrial automation parts storefront for sensors, PLCs, drives, motors, and control-panel components.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <StorefrontLayout>{children}</StorefrontLayout>
      </body>
    </html>
  );
}
