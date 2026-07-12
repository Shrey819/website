import Link from "next/link";
import { FaFacebookF, FaLinkedinIn, FaTwitter, FaYoutube } from "react-icons/fa";
import { categories } from "@/data/categories";
import { UI_IDS } from "@/constants/identifiers";
import { NAVIGATION_LABELS, STORE_CONFIG } from "@/constants/store";

const usefulLinks = [
  { label: NAVIGATION_LABELS.home, href: "/" },
  { label: NAVIGATION_LABELS.allProducts, href: "/search" },
  { label: NAVIGATION_LABELS.about, href: "/about" },
  { label: NAVIGATION_LABELS.contact, href: "/contact" },
];

const serviceLinks = [
  { label: "Track Order", href: "/orders" },
  { label: "Customer Profile", href: "/profile" },
  { label: NAVIGATION_LABELS.wishlist, href: "/wishlist" },
  { label: NAVIGATION_LABELS.cart, href: "/cart" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id={UI_IDS.siteFooter} className="bg-[var(--navy)] text-slate-200">
      <div className="storefront-container grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_repeat(4,1fr)]">
        <section className="sm:col-span-2 lg:col-span-1">
          <h2 className="text-lg font-black text-white">{STORE_CONFIG.name}</h2>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-300">
            A migration-ready storefront for industrial automation parts, sensors, PLCs, drives, and control-panel essentials.
          </p>
          <div className="mt-4 flex gap-2" aria-label="Social media links">
            {[
              { label: "LinkedIn placeholder", icon: FaLinkedinIn },
              { label: "Facebook placeholder", icon: FaFacebookF },
              { label: "Twitter placeholder", icon: FaTwitter },
              { label: "YouTube placeholder", icon: FaYoutube },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a key={item.label} className="grid size-9 place-items-center rounded-md border border-white/20 bg-white/5 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" href="#" aria-label={item.label}>
                  <Icon aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </section>

        <FooterColumn title="Categories">
          {categories.map((category) => (
            <Link key={category.slug} href={`/category/${category.slug}`}>{category.name}</Link>
          ))}
        </FooterColumn>

        <FooterColumn title="Useful Links">
          {usefulLinks.map((link) => (
            <Link key={link.href} href={link.href}>{link.label}</Link>
          ))}
        </FooterColumn>

        <FooterColumn title="Customer Service">
          {serviceLinks.map((link) => (
            <Link key={link.href} href={link.href}>{link.label}</Link>
          ))}
        </FooterColumn>

        <section className="grid content-start gap-2 text-sm">
          <h2 className="mb-1 font-black text-white">Contact</h2>
          <p className="text-slate-300">Phone: {STORE_CONFIG.phoneLabel}</p>
          <p className="text-slate-300">Email: {STORE_CONFIG.email}</p>
          <p className="text-slate-300">Address: {STORE_CONFIG.address}</p>
          <p className="text-xs font-semibold text-blue-200">Contact details are placeholders.</p>
        </section>
      </div>
      <div className="border-t border-white/15 py-4">
        <div className="storefront-container flex flex-wrap items-center justify-between gap-3 text-sm text-slate-300">
          <p>&copy; {year} {STORE_CONFIG.name}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/about">Privacy placeholder</Link>
            <Link href="/about">Terms placeholder</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid content-start gap-2 text-sm">
      <h2 className="mb-1 font-black text-white">{title}</h2>
      <div className="grid gap-2 text-slate-300 [&_a:hover]:text-white [&_a:focus-visible]:text-white [&_a:focus-visible]:outline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_a:focus-visible]:outline-white">
        {children}
      </div>
    </section>
  );
}
