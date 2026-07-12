import { FaBoxOpen, FaClipboardCheck, FaDesktop, FaInfoCircle, FaSearch, FaTags } from "react-icons/fa";
import { UI_IDS } from "@/constants/identifiers";

const benefits = [
  {
    title: "Organized Product Catalogue",
    description: "Products are grouped clearly across sensors, PLCs and drives for faster catalogue browsing.",
    icon: <FaTags />,
  },
  {
    title: "Detailed Technical Information",
    description: "Product models, SKUs and relevant details are presented clearly for comparison.",
    icon: <FaInfoCircle />,
  },
  {
    title: "Bulk Requirement Assistance",
    description: "Customers can submit multi-product and project enquiries through the contact path.",
    icon: <FaClipboardCheck />,
  },
  {
    title: "Responsive Shopping Experience",
    description: "The catalogue is designed for desktop, tablet and mobile browsers.",
    icon: <FaDesktop />,
  },
  {
    title: "Product Discovery",
    description: "Search and category navigation make automation parts easier to locate.",
    icon: <FaSearch />,
  },
  {
    title: "Direct Enquiry Support",
    description: "Customers can contact the business for product and availability questions.",
    icon: <FaBoxOpen />,
  },
];

export default function BenefitsSection() {
  return (
    <section
      id={UI_IDS.benefitsSection}
      className="grid gap-6 rounded-xl border border-[var(--border)] bg-white p-4 shadow-[0_12px_28px_rgba(11,31,53,0.06)] sm:p-6 lg:p-8"
      aria-labelledby="benefits-section-title"
    >
      <div className="grid gap-3">
        <span className="eyebrow">Why Choose Us</span>
        <h2 id="benefits-section-title" className="max-w-3xl text-3xl font-black leading-tight text-[var(--navy)] sm:text-4xl">
          Built for practical automation-parts discovery
        </h2>
        <p className="max-w-3xl text-base leading-7 text-[var(--muted)]">
          The storefront focuses on clear catalogue structure, readable product information and responsive access for
          procurement and maintenance workflows.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {benefits.map((benefit) => (
          <article
            key={benefit.title}
            className="grid gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:border-[var(--blue)]/35 hover:bg-white hover:shadow-[0_12px_26px_rgba(11,31,53,0.08)] motion-reduce:transition-none"
          >
            <span className="grid size-11 place-items-center rounded-lg bg-white text-lg text-[var(--blue)] shadow-sm" aria-hidden="true">
              {benefit.icon}
            </span>
            <div className="grid gap-2">
              <h3 className="text-lg font-black leading-tight text-[var(--navy)]">{benefit.title}</h3>
              <p className="text-sm leading-7 text-[var(--muted)]">{benefit.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
