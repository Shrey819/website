import Link from "next/link";
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import { STORE_CONFIG } from "@/constants/store";

export default function TopBar() {
  return (
    <section className="bg-[var(--navy)] text-sm text-white" aria-label="Store contact information">
      <div className="storefront-container flex min-h-10 flex-wrap items-center justify-between gap-x-5 gap-y-2 py-2">
        <p className="font-semibold">{STORE_CONFIG.welcomeMessage}</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm">
          <a className="inline-flex items-center gap-2 hover:text-blue-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" href={`tel:${STORE_CONFIG.phone}`}>
            <FaPhoneAlt aria-hidden="true" />
            <span>{STORE_CONFIG.phoneLabel}</span>
            <span className="hidden rounded-full bg-white/15 px-2 py-0.5 text-[0.68rem] font-bold sm:inline">Placeholder</span>
          </a>
          <a className="hidden items-center gap-2 hover:text-blue-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inline-flex" href={`mailto:${STORE_CONFIG.email}`}>
            <FaEnvelope aria-hidden="true" />
            <span>{STORE_CONFIG.email}</span>
          </a>
          <Link className="font-semibold hover:text-blue-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" href="/orders">
            {STORE_CONFIG.trackOrderLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
