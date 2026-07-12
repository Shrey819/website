"use client";

import { type FormEvent, useId, useState } from "react";
import { UI_IDS } from "@/constants/identifiers";

const interestOptions = [
  { value: "general-updates", label: "General product updates" },
  { value: "sensors", label: "Sensors" },
  { value: "plcs", label: "PLCs" },
  { value: "drives", label: "Drives" },
  { value: "bulk-order", label: "Bulk-order enquiry" },
] as const;

type InterestValue = (typeof interestOptions)[number]["value"];

type FormState = {
  name: string;
  email: string;
  interest: "" | InterestValue;
  consent: boolean;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: "",
  email: "",
  interest: "",
  consent: false,
};

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export default function EnquiryForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState("Demo form only. Online enquiry submission is not connected yet.");
  const idPrefix = useId();

  const fieldIds = {
    name: `${idPrefix}-name`,
    email: `${idPrefix}-email`,
    interest: `${idPrefix}-interest`,
    consent: `${idPrefix}-consent`,
  };

  const errorIds = {
    name: `${fieldIds.name}-error`,
    email: `${fieldIds.email}-error`,
    interest: `${fieldIds.interest}-error`,
    consent: `${fieldIds.consent}-error`,
  };

  const validate = () => {
    const nextErrors: FormErrors = {};

    if (form.name.trim().length < 2) {
      nextErrors.name = "Enter your name.";
    }

    if (!isValidEmail(form.email.trim())) {
      nextErrors.email = "Enter a valid business email address.";
    }

    if (!form.interest) {
      nextErrors.interest = "Select an enquiry interest.";
    }

    if (!form.consent) {
      nextErrors.consent = "Confirm consent before continuing.";
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setStatus("Form validation completed. Online enquiry submission will be enabled when the backend is connected.");
      return;
    }

    setStatus("Please review the highlighted fields.");
  };

  return (
    <form id={UI_IDS.homeEnquiryForm} className="grid gap-4 rounded-xl border border-[var(--border)] bg-white p-4 shadow-[0_12px_28px_rgba(11,31,53,0.06)] sm:p-5" noValidate onSubmit={handleSubmit}>
      <div className="rounded-lg border border-[var(--accent)]/35 bg-[var(--accent)]/12 p-3 text-sm font-semibold text-[#7a5200]">
        Demonstration form: validation runs in the browser only.
      </div>

      <div className="grid gap-2">
        <label className="text-sm font-black text-[var(--navy)]" htmlFor={fieldIds.name}>
          Name
        </label>
        <input
          id={fieldIds.name}
          className="min-h-11 rounded-lg border border-[var(--border)] px-3 text-[var(--foreground)] outline-none transition focus:border-[var(--blue)] focus:ring-2 focus:ring-[var(--blue)]/15 motion-reduce:transition-none"
          value={form.name}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? errorIds.name : undefined}
          autoComplete="name"
          onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
        />
        {errors.name ? <p id={errorIds.name} className="text-sm font-semibold text-red-700">{errors.name}</p> : null}
      </div>

      <div className="grid gap-2">
        <label className="text-sm font-black text-[var(--navy)]" htmlFor={fieldIds.email}>
          Business email
        </label>
        <input
          id={fieldIds.email}
          className="min-h-11 rounded-lg border border-[var(--border)] px-3 text-[var(--foreground)] outline-none transition focus:border-[var(--blue)] focus:ring-2 focus:ring-[var(--blue)]/15 motion-reduce:transition-none"
          type="email"
          value={form.email}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? errorIds.email : undefined}
          autoComplete="email"
          onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
        />
        {errors.email ? <p id={errorIds.email} className="text-sm font-semibold text-red-700">{errors.email}</p> : null}
      </div>

      <div className="grid gap-2">
        <label className="text-sm font-black text-[var(--navy)]" htmlFor={fieldIds.interest}>
          Interest
        </label>
        <select
          id={fieldIds.interest}
          className="min-h-11 rounded-lg border border-[var(--border)] bg-white px-3 text-[var(--foreground)] outline-none transition focus:border-[var(--blue)] focus:ring-2 focus:ring-[var(--blue)]/15 motion-reduce:transition-none"
          value={form.interest}
          aria-invalid={Boolean(errors.interest)}
          aria-describedby={errors.interest ? errorIds.interest : undefined}
          onChange={(event) => setForm((current) => ({ ...current, interest: event.target.value as FormState["interest"] }))}
        >
          <option value="">Select an interest</option>
          {interestOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.interest ? <p id={errorIds.interest} className="text-sm font-semibold text-red-700">{errors.interest}</p> : null}
      </div>

      <div className="grid gap-2">
        <label className="flex gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 text-sm font-semibold leading-6 text-[var(--foreground)]" htmlFor={fieldIds.consent}>
          <input
            id={fieldIds.consent}
            className="mt-1 size-4 shrink-0 accent-[var(--blue)]"
            type="checkbox"
            checked={form.consent}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? errorIds.consent : undefined}
            onChange={(event) => setForm((current) => ({ ...current, consent: event.target.checked }))}
          />
          I agree to be contacted about this enquiry when online submission is connected.
        </label>
        {errors.consent ? <p id={errorIds.consent} className="text-sm font-semibold text-red-700">{errors.consent}</p> : null}
      </div>

      <button
        className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[var(--blue)] px-5 text-sm font-black text-white transition hover:bg-[var(--blue-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] motion-reduce:transition-none"
        type="submit"
      >
        Validate Enquiry Interest
      </button>

      <p id={UI_IDS.enquiryFormStatus} className="text-sm font-semibold leading-6 text-[var(--muted)]" aria-live="polite">
        {status}
      </p>
    </form>
  );
}
