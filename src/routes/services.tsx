import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { btn } from "@/components/site/buttons";
import { Reveal } from "@/components/site/Reveal";
import { Container, CtaBand, PageHero, SampleNote } from "@/components/site/sections";
import { seo } from "@/lib/seo";
import { services } from "@/lib/site-data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: seo(
      "Services — Shopify, SEO, Email and Social Commerce | AMSAL Marketing",
      "Shopify development, website design, SEO, email marketing, TikTok Shop, product listing optimization, platform integration, and social media marketing.",
    ),
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Design. Sell. Scale."
        text="A complete set of e-commerce services, available individually or as one connected growth program."
      >
        <Link to="/contact" className={btn.gold}>
          Request a Quote
        </Link>
      </PageHero>

      <nav aria-label="Jump to a service" className="border-b border-border bg-surface">
        <Container className="flex flex-wrap gap-x-6 gap-y-2 py-5">
          {services.map((s) => (
            <Link
              key={s.slug}
              to="/services"
              hash={s.slug}
              className="text-sm font-medium text-primary/75 underline-offset-4 hover:text-primary hover:underline"
            >
              {s.name}
            </Link>
          ))}
        </Container>
      </nav>

      <div>
        {services.map((s, i) => (
          <section
            key={s.slug}
            id={s.slug}
            className={`scroll-mt-24 py-20 md:py-28 ${i % 2 === 1 ? "bg-surface" : ""}`}
          >
            <Container>
              <Reveal className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
                <div>
                  <div className="flex items-center gap-4">
                    <span className="font-display text-xl text-gold-deep">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px w-12 bg-gold" aria-hidden="true" />
                    <s.icon className="size-7 text-gold" strokeWidth={1.4} aria-hidden="true" />
                  </div>
                  <h2 className="mt-6 text-4xl text-primary md:text-5xl">{s.name}</h2>
                  <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{s.overview}</p>
                  <div className="mt-8 border-l border-gold pl-5">
                    <p className="eyebrow text-gold-deep">Ideal for</p>
                    <p className="mt-2 text-primary">{s.ideal}</p>
                  </div>
                  <Link to="/contact" className={`${btn.navy} mt-9`}>
                    Book a Consultation
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
                <div className="grid content-start gap-10 sm:grid-cols-2">
                  <figure className="sm:col-span-2">
                    <img
                      src={s.image}
                      alt={s.imageAlt}
                      width={1536}
                      height={1024}
                      loading={i === 0 ? "eager" : "lazy"}
                      className="aspect-[3/2] w-full object-cover"
                    />
                    <figcaption className="mt-3">
                      <SampleNote>Sample picture with a made-up brand, not client work</SampleNote>
                    </figcaption>
                  </figure>
                  <div>
                    <h3 className="eyebrow font-sans text-gold-deep">Key Benefits</h3>
                    <ul className="mt-5 space-y-4">
                      {s.benefits.map((b) => (
                        <li key={b} className="flex gap-3 leading-relaxed text-primary">
                          <Check
                            className="mt-1 size-4 shrink-0 text-gold-deep"
                            aria-hidden="true"
                          />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="eyebrow font-sans text-gold-deep">Deliverables</h3>
                    <ul className="mt-5 divide-y divide-border border-y border-border">
                      {s.deliverables.map((d) => (
                        <li key={d} className="py-3 text-primary">
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </Container>
          </section>
        ))}
      </div>

      <CtaBand />
    </>
  );
}
