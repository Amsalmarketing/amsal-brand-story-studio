import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useRef, useState, type FormEvent, type ReactNode } from "react";

import { btn } from "@/components/site/buttons";
import { Container, PageHero } from "@/components/site/sections";
import { submitInquiry } from "@/lib/inquiry.functions";
import { inquirySchema } from "@/lib/inquiry.schema";
import { seo } from "@/lib/seo";
import {
  budgetOptions,
  contactMethods,
  serviceOptions,
  site,
  timelineOptions,
} from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: seo(
      "Contact AMSAL Marketing — Book a Free Consultation",
      "Tell us about your business, your goals, and the challenges you are facing. Our team will review your inquiry and get back to you with the next steps.",
    ),
  }),
  component: Contact,
});

const field =
  "mt-2 w-full rounded-sm border border-input bg-background px-4 py-3 text-base text-primary placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

const empty = {
  fullName: "",
  businessName: "",
  email: "",
  phone: "",
  websiteUrl: "",
  service: "",
  budget: "",
  timeline: "",
  message: "",
  contactMethod: "Email",
};

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-primary">
        {label}
        {required ? <span className="text-gold-deep"> *</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const formRef = useRef<HTMLFormElement>(null);
  const submit = useServerFn(submitInquiry);
  const mutation = useMutation({ mutationFn: submit });
  const sent = mutation.data?.ok === true;
  const failed = mutation.isError || mutation.data?.ok === false;

  const set = (key: keyof typeof empty) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    // Clear a field's message as soon as the visitor edits it.
    setErrors((prev) => Object.fromEntries(Object.entries(prev).filter(([k]) => k !== key)));
  };

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = inquirySchema.safeParse(values);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]);
        next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  function bookCall() {
    setValues((v) => ({ ...v, contactMethod: "Phone" }));
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    document.getElementById("fullName")?.focus({ preventScroll: true });
  }

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let’s Build Something That Grows."
        text="Tell us about your business, your goals, and the challenges you are facing. Our team will review your inquiry and get back to you with the next steps."
      />

      <section className="py-20 md:py-28">
        <Container className="grid gap-16 lg:grid-cols-[1.5fr_1fr]">
          <div>
            {sent ? (
              <div role="status" className="rounded-md bg-surface p-10 md:p-14">
                <CheckCircle2 className="size-10 text-gold-deep" aria-hidden="true" />
                <h2 className="mt-6 text-4xl text-primary">Thank you — your inquiry is in.</h2>
                <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted-foreground">
                  Our team will review your inquiry and get back to you with the next steps.
                </p>
                <button
                  type="button"
                  className={`${btn.outline} mt-8`}
                  onClick={() => {
                    setValues(empty);
                    mutation.reset();
                  }}
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={onSubmit}
                noValidate
                className="scroll-mt-28 space-y-6"
                aria-label="Project inquiry"
              >
                <h2 className="text-4xl text-primary">Project inquiry</h2>
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field id="fullName" label="Full Name" required error={errors["fullName"]}>
                    <input
                      id="fullName"
                      autoComplete="name"
                      maxLength={120}
                      value={values.fullName}
                      onChange={set("fullName")}
                      aria-invalid={Boolean(errors["fullName"])}
                      className={field}
                    />
                  </Field>
                  <Field id="businessName" label="Business Name">
                    <input
                      id="businessName"
                      autoComplete="organization"
                      maxLength={160}
                      value={values.businessName}
                      onChange={set("businessName")}
                      className={field}
                    />
                  </Field>
                  <Field id="email" label="Email Address" required error={errors["email"]}>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      maxLength={255}
                      value={values.email}
                      onChange={set("email")}
                      aria-invalid={Boolean(errors["email"])}
                      className={field}
                    />
                  </Field>
                  <Field id="phone" label="Phone Number">
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      maxLength={40}
                      value={values.phone}
                      onChange={set("phone")}
                      className={field}
                    />
                  </Field>
                  <Field id="websiteUrl" label="Website URL">
                    <input
                      id="websiteUrl"
                      inputMode="url"
                      autoComplete="url"
                      maxLength={255}
                      placeholder="yourstore.com"
                      value={values.websiteUrl}
                      onChange={set("websiteUrl")}
                      className={field}
                    />
                  </Field>
                  <Field id="service" label="Services Needed" required error={errors["service"]}>
                    <select
                      id="service"
                      value={values.service}
                      onChange={set("service")}
                      aria-invalid={Boolean(errors["service"])}
                      className={field}
                    >
                      <option value="">Select a service</option>
                      {serviceOptions.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </Field>
                  <Field id="budget" label="Estimated Budget">
                    <select id="budget" value={values.budget} onChange={set("budget")} className={field}>
                      <option value="">Select a range</option>
                      {budgetOptions.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </Field>
                  <Field id="timeline" label="Project Timeline">
                    <select
                      id="timeline"
                      value={values.timeline}
                      onChange={set("timeline")}
                      className={field}
                    >
                      <option value="">Select a timeline</option>
                      {timelineOptions.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </Field>
                </div>
                <Field
                  id="message"
                  label="Tell Us About Your Project"
                  required
                  error={errors["message"]}
                >
                  <textarea
                    id="message"
                    rows={6}
                    maxLength={4000}
                    value={values.message}
                    onChange={set("message")}
                    aria-invalid={Boolean(errors["message"])}
                    className={field}
                  />
                </Field>
                <fieldset>
                  <legend className="text-sm font-semibold text-primary">
                    Preferred Contact Method
                  </legend>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {contactMethods.map((m) => (
                      <label
                        key={m}
                        className="flex cursor-pointer items-center gap-2 rounded-sm border border-input px-4 py-2.5 text-sm font-medium text-primary has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground"
                      >
                        <input
                          type="radio"
                          name="contactMethod"
                          value={m}
                          checked={values.contactMethod === m}
                          onChange={set("contactMethod")}
                          className="accent-gold"
                        />
                        {m}
                      </label>
                    ))}
                  </div>
                </fieldset>
                {failed ? (
                  <p role="alert" className="text-sm text-destructive">
                    We couldn’t send your inquiry just now. Please try again, or email us at{" "}
                    {site.email}.
                  </p>
                ) : null}
                <button type="submit" disabled={mutation.isPending} className={btn.navy}>
                  {mutation.isPending ? "Submitting…" : "Submit Inquiry"}
                </button>
              </form>
            )}
          </div>

          <aside className="space-y-8">
            <div className="bg-primary p-8 text-primary-foreground md:p-10">
              <h2 className="text-3xl">Contact details</h2>
              <ul className="mt-8 space-y-5 text-primary-foreground/80">
                <li className="flex items-start gap-4">
                  <Mail className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
                  <a href={`mailto:${site.email}`} className="break-all hover:text-gold">
                    {site.email}
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <Phone className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
                  {site.phone}
                </li>
                <li className="flex items-start gap-4">
                  <MapPin className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
                  {site.location}
                </li>
                <li className="flex items-start gap-4">
                  <Clock className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
                  {site.hours}
                </li>
              </ul>
              <div className="mt-8 h-px bg-gold/40" aria-hidden="true" />
              <p className="eyebrow mt-8 text-gold">Social</p>
              <div className="mt-4 flex gap-3 text-primary-foreground/60">
                {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                  <span
                    key={i}
                    className="flex size-10 items-center justify-center border border-primary-foreground/20"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                ))}
              </div>
              <p className="mt-3 text-sm text-primary-foreground/60">
                Social media links to be added.
              </p>
            </div>
            <div className="rounded-md bg-surface p-8 md:p-10">
              <h2 className="text-2xl text-primary">Prefer to talk it through?</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Ask for a call and tell us a little about your project. We’ll use your phone number
                to arrange a time.
              </p>
              <button type="button" onClick={bookCall} className={`${btn.gold} mt-6`}>
                Book a Discovery Call
              </button>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
