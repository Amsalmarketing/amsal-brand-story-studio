import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { Container, CtaBand, PageHero, SampleNote } from "@/components/site/sections";
import { seo } from "@/lib/seo";
import { projects } from "@/lib/site-data";

export const Route = createFileRoute("/case-studies/")({
  head: () => ({
    meta: seo(
      "Case Studies — Challenge, Solution, Results | AMSAL Marketing",
      "See how AMSAL Marketing approaches e-commerce challenges, from strategy and store improvements to marketing and measurable outcomes.",
    ),
  }),
  component: CaseStudies,
});

function CaseStudies() {
  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="The challenge, the solution, and the results."
        text="Each case study walks through the business problem, our strategy, the work delivered, and the outcomes."
      />
      <section className="py-20 md:py-28">
        <Container>
          <SampleNote>
            Sample case studies — verified client results will replace these
          </SampleNote>
          <div className="mt-12 divide-y divide-border border-y border-border">
            {projects.map((p, i) => (
              <Reveal key={p.slug}>
                <Link
                  to="/case-studies/$slug"
                  params={{ slug: p.slug }}
                  className="group grid items-center gap-6 py-10 md:grid-cols-[auto_260px_1fr_auto] md:gap-10"
                >
                  <span className="font-display text-2xl text-gold-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="overflow-hidden bg-surface">
                    <img
                      src={p.image}
                      alt={p.imageAlt}
                      width={1472}
                      height={1104}
                      loading={i < 2 ? "eager" : "lazy"}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div>
                    <p className="eyebrow text-gold-deep">{p.industry}</p>
                    <h2 className="mt-3 text-3xl text-primary md:text-4xl">{p.title}</h2>
                    <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
                      {p.challenge}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    View Case Study
                    <ArrowUpRight
                      className="size-4 text-gold-deep transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
