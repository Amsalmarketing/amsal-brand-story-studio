import { Link } from "@tanstack/react-router";
import { Clock, Mail, Phone } from "lucide-react";

import { navLinks, services, site } from "@/lib/site-data";
import { Logo } from "./Logo";
import { NewsletterForm } from "./NewsletterForm";

const heading = "eyebrow text-gold";
const link = "text-sm text-primary-foreground/70 transition-colors hover:text-gold";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
              An e-commerce growth and digital marketing agency helping ambitious brands build,
              optimize, and grow online.
            </p>
          </div>

          <nav aria-label="Quick links">
            <h2 className={heading}>Quick Links</h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h2 className={heading}>Services</h2>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to="/services" hash={s.slug} className={link}>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={heading}>Contact</h2>
            <ul className="mt-5 space-y-3 text-sm text-primary-foreground/70">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                <span className="flex flex-col gap-1.5">
                  {site.emails.map((email) => (
                    <a key={email} href={`mailto:${email}`} className="break-all hover:text-gold">
                      {email}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                <a href={site.phoneHref} className="hover:text-gold">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                {site.hours}
              </li>
            </ul>
            <h2 className={`${heading} mt-10`}>Newsletter</h2>
            <p className="mt-4 mb-4 text-sm text-primary-foreground/70">
              E-commerce ideas and insights, sent occasionally.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-16 h-px bg-gold/40" aria-hidden="true" />

        <div className="mt-8 flex flex-col gap-4 text-sm text-primary-foreground/60 md:flex-row md:items-center md:justify-between">
          <p>{site.footerLine}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/privacy" className="hover:text-gold">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-gold">
              Terms of Service
            </Link>
            <span>© {new Date().getFullYear()} AMSAL Marketing. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
