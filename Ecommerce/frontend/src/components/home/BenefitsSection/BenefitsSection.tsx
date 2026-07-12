import { FaHeadset, FaLock, FaShippingFast, FaTools, FaTruckLoading } from "react-icons/fa";
import { UI_IDS } from "../../../constants/identifiers";

const benefits = [
  { title: "Genuine products", description: "Clear product identity and sourcing-ready catalog data.", icon: FaTools },
  { title: "Technical support", description: "Help matching sensors, controllers, drives, and panel parts.", icon: FaHeadset },
  { title: "Fast delivery", description: "Responsive dispatch planning for maintenance teams.", icon: FaShippingFast },
  { title: "Secure payments", description: "Payment UI will be added later with secure checkout flow.", icon: FaLock },
  { title: "Bulk-order support", description: "Support for BOQs, spares lists, and planned shutdown orders.", icon: FaTruckLoading },
];

const BenefitsSection = () => {
  return (
    <section id={UI_IDS.benefitsSection} className="home-section" aria-labelledby="benefits-section-title">
      <div className="section-heading">
        <span className="section-kicker">Why choose us</span>
        <h2 id="benefits-section-title">Built for industrial buyers and maintenance teams</h2>
      </div>
      <div className="benefits-grid">
        {benefits.map((benefit) => {
          const Icon = benefit.icon;
          return (
            <article className="benefit-card" key={benefit.title}>
              <span aria-hidden="true">
                <Icon />
              </span>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default BenefitsSection;



