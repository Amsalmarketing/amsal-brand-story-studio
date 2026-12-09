import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Container, CtaBand, PageHero, SampleNote } from "@/components/site/sections";
import { seo } from "@/lib/seo";
import { projects, workFilters } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/work")({
  validateSearch: (search: Record<string, unknown>): { category?: string } => {
    const c = search["category"];
    return typeof c === "string" && c ? { category: c } : {};
  },
  head: () => ({
    meta: seo(
      "Our Work — E-commerce Portfolio | AMSAL Marketing",
      "Explore e-commerce, Shopify, website design, SEO, and social commerce concepts from AMSAL Marketing.",
    ),
  }),
  component: Work,
});

const chip =
  "rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

function Work() {
  const { category } = Route.useSearch();
  const active = workFilters.find((f) => f === category);
  const shown = active ? projects.filter((p) => p.filters.includes(active)) : projects;

  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Turn Your Online Store Into a Growth Engine."
        text="A look at the kind of e-commerce work we do, across beauty, apparel, outdoor, fashion, and direct-to-consumer brands."
      />

      <section className="py-20 md:py-28">
        <Container>
          <SampleNote>
            Selected inspiration — sample concepts shown until client projects are added
          </SampleNote>

          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            <Link
              to="/work"
              search={{}}
              resetScroll={false}
              aria-pressed={!active}
              className={cn(
                chip,
                !active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-primary hover:border-primary",
              )}
            >
              All
            </Link>
            {workFilters.map((f) => (
              <Link
                key={f}
                to="/work"
                search={{ category: f }}
                resetScroll={false}
                aria-pressed={active === f}
                className={cn(
                  chip,
                  active === f
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-primary hover:border-primary",
                )}
              >
                {f}
              </Link>
            ))}
          </div>

          <div className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2">
            {shown.map((p, i) => (
              <article key={p.slug} className="group">
                <div className="overflow-hidden bg-surface">
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    width={1472}
                    height={1104}
                    {...(i < 2 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1">
                  <p className="eyebrow text-gold-deep">{p.industry}</p>
                  <p className="text-sm text-muted-foreground">{p.brandType}</p>
                </div>
                <h2 className="mt-3 text-3xl text-primary">{p.title}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{p.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Services provided">
                  {p.services.map((s) => (
                    <li key={s} className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-primary">
                      {s}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/case-studies/$slug"
                  params={{ slug: p.slug }}
                  aria-label={`View project: ${p.title}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                >
                  View Project
                  <ArrowUpRight className="size-4 text-gold-deep" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          {shown.length === 0 ? (
            <p className="mt-10 text-muted-foreground">No projects in this category yet.</p>
          ) : null}
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
