import { type FormEvent, useState } from "react";
import { UI_IDS } from "../../../constants/identifiers";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section id={UI_IDS.newsletterSection} className="newsletter-section" aria-labelledby="newsletter-section-title">
      <div>
        <span className="section-kicker">Enquiry updates</span>
        <h2 id="newsletter-section-title">Get automation parts updates</h2>
        <p>Join the placeholder enquiry list for stock alerts, catalog updates, and bulk-order support.</p>
      </div>
      <form onSubmit={handleSubmit} className="newsletter-form">
        <label className="sr-only" htmlFor="newsletter-email">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="work@email.com"
          required
        />
        <button type="submit" className="button button--primary">
          Submit
        </button>
        {submitted ? <p className="newsletter-form__success">Thanks. This is a temporary UI-only success message.</p> : null}
      </form>
    </section>
  );
};

export default NewsletterSection;



