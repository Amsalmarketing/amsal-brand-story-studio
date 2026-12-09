import { createFileRoute } from "@tanstack/react-router";
import { Star } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { Container, CtaBand, PageHero, SampleNote } from "@/components/site/sections";
import { seo } from "@/lib/seo";
import { testimonialSlots } from "@/lib/site-data";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: seo(
      "Testimonials — Trusted by Ambitious Businesses | AMSAL Marketing",
      "What clients say about working with AMSAL Marketing on e-commerce, design, and digital marketing.",
    ),
  }),
  component: Testimonials,
});

function Testimonials() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="Trusted by Ambitious Businesses"
        text="What clients say about working with AMSAL Marketing."
      />
      <section className="bg-surface py-20 md:py-28">
        <Container>
          <SampleNote>Placeholder testimonials — real client quotes will replace these</SampleNote>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonialSlots.map((t, i) => (
              <Reveal key={t.category} delay={(i % 3) * 80}>
                <figure className="flex h-full flex-col rounded-md bg-background p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <div className="flex gap-1" role="img" aria-label="Five star rating placeholder">
                    {Array.from({ length: 5 }, (_, n) => (
                      <Star key={n} className="size-4 fill-gold text-gold" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="mt-6 flex-1 font-display text-xl leading-snug text-primary/70 italic">
                    “Placeholder — a client quote about {t.topic} will appear here.”
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-4 border-t border-border pt-6">
                    <span
                      className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-gold"
                      aria-hidden="true"
                    >
                      CN
                    </span>
                    <span>
                      <span className="block font-semibold text-primary">Client Name</span>
                      <span className="block text-sm text-muted-foreground">Role, Company</span>
                      <span className="eyebrow mt-1 block text-gold-deep">{t.category}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
