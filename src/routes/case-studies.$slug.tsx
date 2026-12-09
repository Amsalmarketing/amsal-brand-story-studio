import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { btn } from "@/components/site/buttons";
import { Reveal } from "@/components/site/Reveal";
import { Container, CtaBand, SampleNote } from "@/components/site/sections";
import { seo } from "@/lib/seo";
import { projects } from "@/lib/site-data";

export const Route = createFileRoute("/case-studies/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? seo(`${loaderData.title} — Case Study | AMSAL Marketing`, loaderData.summary)
      : [{ title: "Case Study | AMSAL Marketing" }, { name: "robots", content: "noindex" }],
  }),
  component: CaseStudy,
  notFoundComponent: () => (
    <Container className="py-32 text-center">
      <h1 className="text-4xl text-primary">Case study not found</h1>
      <Link to="/case-studies" className={`${btn.navy} mt-8`}>
        All Case Studies
      </Link>
    </Container>
  ),
  errorComponent: () => (
    <Container className="py-32 text-center">
      <h1 className="text-4xl text-primary">This case study didn’t load</h1>
      <Link to="/case-studies" className={`${btn.navy} mt-8`}>
        All Case Studies
      </Link>
    </Container>
  ),
});

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid gap-4 border-t border-border py-10 md:grid-cols-[220px_1fr] md:gap-12">
      <h2 className="eyebrow font-sans text-gold-deep">{title}</h2>
      <div className="max-w-2xl text-lg leading-relaxed text-primary">{children}</div>
    </Reveal>
  );
}

function CaseStudy() {
  const p = Route.useLoaderData();

  return (
    <>
      <section className="bg-primary text-primary-foreground">
        <Container className="py-16 md:py-24">
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-gold"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            All Case Studies
          </Link>
          <p className="eyebrow mt-10 text-gold">{p.industry}</p>
          <h1 className="mt-5 max-w-4xl text-5xl md:text-6xl lg:text-7xl">{p.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/75">
            {p.summary}
          </p>
          <dl className="mt-12 grid gap-8 border-t border-primary-foreground/15 pt-8 sm:grid-cols-3">
            <div>
              <dt className="eyebrow text-gold">Client industry</dt>
              <dd className="mt-2">{p.industry}</dd>
            </div>
            <div>
              <dt className="eyebrow text-gold">Brand type</dt>
              <dd className="mt-2">{p.brandType}</dd>
            </div>
            <div>
              <dt className="eyebrow text-gold">Services provided</dt>
              <dd className="mt-2">{p.services.join(", ")}</dd>
            </div>
          </dl>
        </Container>
      </section>

      <Container className="py-16 md:py-20">
        <SampleNote>Sample case study — illustrative concept, not a client project</SampleNote>
        <img
          src={p.image}
          alt={p.imageAlt}
          width={1472}
          height={1104}
          fetchPriority="high"
          className="mt-8 aspect-[16/9] w-full object-cover"
        />

        <div className="mt-12">
          <Block title="Business challenge">{p.challenge}</Block>
          <Block title="Strategy">{p.strategy}</Block>
          <Block title="Website or store improvements">
            <ul className="space-y-3">
              {p.improvements.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-3 size-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Block>
          <Block title="Marketing approach">{p.marketing}</Block>
        </div>
      </Container>

      <section className="bg-surface py-20 md:py-24">
        <Container>
          <h2 className="text-4xl text-primary md:text-5xl">Results</h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Measurable outcomes appear here once verified figures are available.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {p.metrics.map((m) => (
              <div key={m} className="rounded-md bg-background p-8">
                <p className="font-display text-6xl text-gold-deep" aria-hidden="true">
                  —
                </p>
                <p className="mt-4 text-xl font-semibold text-primary">{m}</p>
                <p className="mt-1 text-sm text-muted-foreground">Verified figure to be added</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="mx-auto block h-px w-16 bg-gold" aria-hidden="true" />
            <blockquote className="mt-8 font-display text-3xl leading-snug text-primary/60 italic md:text-4xl">
              “Client quote to be added once this project has a verified testimonial.”
            </blockquote>
            <p className="mt-6 text-sm font-semibold text-muted-foreground">
              Client name · Role, Company
            </p>
          </Reveal>

          <h2 className="mt-20 text-3xl text-primary md:text-4xl">Project gallery</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <img
              src={p.image}
              alt={p.imageAlt}
              width={1472}
              height={1104}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            {["Store screenshot to be added", "Campaign visual to be added"].map((label) => (
              <div
                key={label}
                className="flex aspect-[4/3] items-center justify-center border border-dashed border-input bg-surface p-6 text-center text-sm text-muted-foreground"
              >
                {label}
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand title="Want results like these for your brand?" label="Start Your Project" />
    </>
  );
}
