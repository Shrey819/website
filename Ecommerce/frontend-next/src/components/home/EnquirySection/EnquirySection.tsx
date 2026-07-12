import Link from "next/link";
import { FaEnvelopeOpenText, FaIndustry, FaListAlt } from "react-icons/fa";
import EnquiryForm from "@/components/home/EnquiryForm";
import { UI_IDS } from "@/constants/identifiers";

const enquiryPoints = [
  { label: "Product information requests", icon: <FaListAlt /> },
  { label: "Availability update interest", icon: <FaEnvelopeOpenText /> },
  { label: "Bulk-order assistance path", icon: <FaIndustry /> },
];

export default function EnquirySection() {
  return (
    <section
      id={UI_IDS.homeEnquiry}
      className="grid gap-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:p-8"
      aria-labelledby="home-enquiry-title"
    >
      <div className="grid gap-5">
        <div className="grid gap-3">
          <span className="eyebrow">Stay Connected</span>
          <h2 id="home-enquiry-title" className="max-w-3xl text-3xl font-black leading-tight text-[var(--navy)] sm:text-4xl">
            Register interest in product updates and enquiries
          </h2>
          <p className="max-w-3xl text-base leading-7 text-[var(--muted)]">
            Request product information, availability updates or bulk-order assistance for automation parts. Online
            submission will be connected in a future backend step.
          </p>
        </div>

        <ul className="grid gap-3" aria-label="Enquiry support areas">
          {enquiryPoints.map((point) => (
            <li key={point.label} className="flex items-center gap-3 rounded-lg border border-[var(--border)] bg-white p-3 text-sm font-bold text-[var(--navy)]">
              <span className="grid size-9 shrink-0 place-items-center rounded-md bg-[var(--blue)]/10 text-[var(--blue)]" aria-hidden="true">
                {point.icon}
              </span>
              {point.label}
            </li>
          ))}
        </ul>

        <Link
          className="button-link min-h-11 w-fit px-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]"
          href="/contact"
        >
          Contact the Store
        </Link>
      </div>

      <EnquiryForm />
    </section>
  );
}
