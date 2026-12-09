import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Compass, Layers, Target, TrendingUp } from "lucide-react";

import heroAsset from "@/assets/hero-store.jpg.asset.json";
import { btn, textLink } from "@/components/site/buttons";
import { Reveal } from "@/components/site/Reveal";
import { Container, CtaBand, SampleNote, SectionHeading } from "@/components/site/sections";
import { seo } from "@/lib/seo";
import { expertise, projects, services } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: seo(
      "AMSAL Marketing — We Build, Optimize, and Grow E-commerce Brands",
      "AMSAL Marketing helps ambitious businesses create high-performing online stores, attract more customers, and scale through smart digital marketing and e-commerce strategy.",
    ),
  }),
  component: Index,
});

const benefits = [
  {
    icon: Compass,
    title: "Strategy-Led",
    text: "Every project begins with clear goals and a practical growth strategy.",
  },
  {
    icon: Target,
    title: "Conversion-Focused",
    text: "We design experiences that turn visitors into customers.",
  },
  {
    icon: TrendingUp,
    title: "Built for Growth",
    text: "Our solutions are designed to support long-term business expansion.",
  },
  {
    icon: Layers,
    title: "Full-Service Expertise",
    text: "Get development, marketing, optimization, and integration support in one place.",
  },
];

const steps = [
  { name: "Discover", text: "Understand your business, audience, and goals." },
  { name: "Plan", text: "Create a clear e-commerce and marketing strategy." },
  { name: "Build", text: "Design, develop, and optimize your digital experience." },
  { name: "Grow", text: "Improve performance through testing, marketing, and ongoing support." },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden bg-primary text-primary-foreground">
        <Container className="grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="eyebrow flex items-center gap-3 text-gold">
              <span className="h-px w-10 bg-gold" aria-hidden="true" />
              Your E-commerce Growth Partner
            </p>
            <h1 className="mt-7 text-5xl sm:text-6xl lg:text-7xl">
              We Build, Optimize, and Grow{" "}
              <em className="whitespace-nowrap text-gold">E-commerce</em> Brands.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-primary-foreground/75">
              AMSAL Marketing helps ambitious businesses create high-performing online stores,
              attract more customers, and scale through smart digital marketing and e-commerce
              strategy.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/contact" className={btn.gold}>
                Book a Free Consultation
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link to="/services" className={btn.outlineLight}>
                Explore Our Services
              </Link>
            </div>
            <p className="mt-10 border-l border-gold pl-4 text-sm text-primary-foreground/65">
              E-commerce strategy, design, development, and growth—all in one place.
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              className="absolute -top-4 -right-4 h-full w-full border border-gold/50"
              aria-hidden="true"
            />
            <img
              src={heroAsset.url}
              alt="Sample online store for a fictional homeware shop, shown on a laptop and a phone"
              width={1152}
              height={1440}
              fetchPriority="high"
              className="relative aspect-[4/5] w-full object-cover"
            />
          </div>
        </Container>
      </section>

      {/* Expertise tags */}
      <section className="border-b border-border" aria-label="Areas of expertise">
        <Container className="py-8">
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {expertise.map((tag) => (
              <li
                key={tag}
                className="flex items-center gap-3 text-sm font-semibold tracking-wide text-primary/80"
              >
                <span className="size-1.5 rotate-45 bg-gold" aria-hidden="true" />
                {tag}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Services preview */}
      <section className="py-24 md:py-32">
        <Container>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="What We Do"
              title="Everything your online store needs to grow."
              text="From the first design to ongoing marketing, each service is built to move your business forward."
            />
            <Link to="/services" className={`${btn.outline} shrink-0 self-start md:self-auto`}>
              Explore Our Services
            </Link>
          </div>
          <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 80} className="bg-background">
                <article className="group flex h-full flex-col transition-colors duration-300 hover:bg-surface">
                  <div className="relative overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.imageAlt}
                      width={1536}
                      height={1024}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-3 top-3 rounded-sm bg-primary/85 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary-foreground">
                      Sample
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-8 md:p-10">
                    <s.icon
                      className="size-8 text-gold transition-transform duration-300 group-hover:-translate-y-1"
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />
                    <h3 className="mt-6 text-2xl text-primary">{s.name}</h3>
                    <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{s.short}</p>
                    <Link
                      to="/services"
                      hash={s.slug}
                      className={`${textLink} mt-6`}
                      aria-label={`Learn more about ${s.name}`}
                    >
                      Learn More
                      <ArrowRight
                        className="size-4 text-gold-deep transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Why choose */}
      <section className="bg-surface py-24 md:py-32">
        <Container>
          <SectionHeading
            eyebrow="Why Choose AMSAL Marketing"
            title="A partner focused on results, not just deliverables."
          />
          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 80}>
                <div className="border-t border-gold pt-6">
                  <b.icon className="size-7 text-gold-deep" strokeWidth={1.4} aria-hidden="true" />
                  <h3 className="mt-5 text-2xl text-primary">{b.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="bg-primary py-24 text-primary-foreground md:py-32">
        <Container>
          <SectionHeading
            light
            eyebrow="Our Process"
            title="Four clear steps from idea to growth."
          />
          <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.name}>
                <Reveal delay={i * 100}>
                  <span className="font-display text-6xl text-gold">0{i + 1}</span>
                  <div className="mt-5 h-px bg-primary-foreground/20" aria-hidden="true" />
                  <h3 className="mt-5 text-2xl">{s.name}</h3>
                  <p className="mt-3 leading-relaxed text-primary-foreground/70">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Featured work */}
      <section className="py-24 md:py-32">
        <Container>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionHeading
                eyebrow="Featured Work"
                title="Selected concepts across the industries we serve."
              />
              <SampleNote className="mt-6">
                Sample concepts — client projects will be added here
              </SampleNote>
            </div>
            <Link to="/work" className={`${btn.outline} shrink-0 self-start md:self-auto`}>
              View Our Work
            </Link>
          </div>
          <div className="mt-16 grid gap-10 md:grid-cols-2">
            {projects.slice(0, 4).map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 100}>
                <article className="group">
                  <div className="overflow-hidden bg-surface">
                    <img
                      src={p.image}
                      alt={p.imageAlt}
                      width={1472}
                      height={1104}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <p className="eyebrow mt-6 text-gold-deep">{p.industry}</p>
                  <h3 className="mt-3 text-3xl text-primary">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{p.summary}</p>
                  <Link
                    to="/case-studies/$slug"
                    params={{ slug: p.slug }}
                    className={`${textLink} mt-5`}
                    aria-label={`View case study: ${p.title}`}
                  >
                    View Case Study
                    <ArrowUpRight className="size-4 text-gold-deep" aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
