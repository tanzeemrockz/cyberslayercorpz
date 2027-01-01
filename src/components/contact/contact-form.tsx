"use client";

import { useRef, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ParticleButton } from "@/components/ui/particle-button";
import { COMPANY_CONTACT } from "@/data/company";
import { ContactVerification } from "./contact-verification";

const verificationKey = process.env.NEXT_PUBLIC_CSC_TURNSTILE_SITE_KEY?.trim();

const NEEDS = [
  "Website",
  "Web Application",
  "Mobile App",
  "Custom Software",
  "E-commerce",
  "Digital Marketing",
  "SEO",
  "AI Integration",
  "Other",
];

const inputClasses =
  "w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3.5 text-sm text-fg transition-all placeholder:text-fg-muted/60 hover:border-white/20 focus:border-white/30 focus:bg-black/60 focus:ring-4 focus:ring-white/[0.06] focus:outline-none";

const labelClasses = "flex flex-col gap-2 text-xs font-medium text-white/70";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [verificationToken, setVerificationToken] = useState("");
  const [verificationReset, setVerificationReset] = useState(0);
  const submission = useRef<{ fields: string; id: string } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting" || (verificationKey && !verificationToken)) return;
    setStatus("submitting");
    setErrorMessage("");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (verificationKey) {
      const fields = JSON.stringify(data);
      if (submission.current?.fields !== fields) {
        submission.current = { fields, id: crypto.randomUUID() };
      }
      data.submissionId = submission.current.id;
      data.turnstileToken = verificationToken;
    }

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const payload = await res.json().catch(() => null);
        throw new Error(
          typeof payload?.error === "string" ? payload.error : "Request failed"
        );
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong."
      );
      setStatus("error");
    } finally {
      if (verificationKey) {
        setVerificationToken("");
        setVerificationReset((value) => value + 1);
      }
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
        className="flex flex-col items-center gap-4 px-6 py-14 text-center"
      >
        <svg
          className="size-14 text-emerald-400"
          viewBox="0 0 52 52"
          fill="none"
          aria-hidden="true"
        >
          <motion.circle
            cx="26"
            cy="26"
            r="23"
            stroke="currentColor"
            strokeWidth="2.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
          <motion.path
            d="M15 27L22.5 34.5L37 19"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.35, delay: 0.35, ease: "easeOut" }}
          />
        </svg>
        <p className="text-2xl font-semibold text-fg">
          Thanks, we&apos;ll be in touch shortly.
        </p>
        <p className="max-w-sm text-sm text-fg-muted">
          Need to share files or follow up right away? Email{" "}
          <a
            href={`mailto:${COMPANY_CONTACT.email}`}
            className="text-white underline underline-offset-4 hover:text-accent-orange transition-colors"
          >
            {COMPANY_CONTACT.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-2 rounded-full border border-white/15 px-5 py-2 text-xs font-medium text-white/80 transition-colors hover:border-white/30 hover:text-white"
        >
          Send another request
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label htmlFor="contact-name" className={labelClasses}>
          <span>Name *</span>
          <input
            id="contact-name"
            name="name"
            required
            autoComplete="name"
            placeholder="Your name"
            className={inputClasses}
          />
        </label>
        <label htmlFor="contact-company" className={labelClasses}>
          <span>Company</span>
          <input
            id="contact-company"
            name="company"
            autoComplete="organization"
            placeholder="Business or studio name"
            className={inputClasses}
          />
        </label>
        <label htmlFor="contact-email" className={labelClasses}>
          <span>Email *</span>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className={inputClasses}
          />
        </label>
        <label htmlFor="contact-phone" className={labelClasses}>
          <span>Phone</span>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 ..."
            className={inputClasses}
          />
        </label>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-1 text-xs font-medium text-white/70">
          What do you need?
        </legend>
        <div className="flex flex-wrap gap-2">
          {NEEDS.map((need) => (
            <label key={need} className="cursor-pointer">
              <input
                type="radio"
                name="service"
                value={need}
                className="peer sr-only"
              />
              <span className="inline-flex min-h-[40px] items-center rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-fg-muted transition-all hover:border-white/25 hover:text-fg peer-checked:border-transparent peer-checked:bg-fg peer-checked:font-medium peer-checked:text-black peer-focus-visible:ring-2 peer-focus-visible:ring-white/40">
                {need}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label htmlFor="contact-description" className={labelClasses}>
        <span>Project description *</span>
        <textarea
          id="contact-description"
          name="description"
          required
          placeholder="Tell us what you want to build, key goals, or any reference links"
          rows={5}
          className={inputClasses}
        />
      </label>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label htmlFor="contact-budget" className={labelClasses}>
          <span>Budget</span>
          <input
            id="contact-budget"
            name="budget"
            placeholder="Estimated range"
            className={inputClasses}
          />
        </label>
        <label htmlFor="contact-timeline" className={labelClasses}>
          <span>Timeline</span>
          <input
            id="contact-timeline"
            name="timeline"
            placeholder="Target launch window"
            className={inputClasses}
          />
        </label>
      </div>

      {verificationKey && (
        <ContactVerification
          siteKey={verificationKey}
          onToken={setVerificationToken}
          reset={verificationReset}
        />
      )}
      <ParticleButton
        type="submit"
        disabled={status === "submitting" || Boolean(verificationKey && !verificationToken)}
        className="self-start"
      >
        {status === "submitting" ? "Sending…" : "Send project request"}
      </ParticleButton>

      {status === "error" && (
        <p role="alert" className="text-sm text-accent-orange">
          {errorMessage || "Something went wrong."} Please try again or email{" "}
          <a
            href={`mailto:${COMPANY_CONTACT.email}`}
            className="underline underline-offset-4 hover:text-white transition-colors"
          >
            {COMPANY_CONTACT.email}
          </a>{" "}
          directly.
        </p>
      )}
    </form>
  );
}
