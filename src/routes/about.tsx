import { createFileRoute, Link } from "@tanstack/react-router";
import { BarChart3, Eye, Lightbulb, Sprout } from "lucide-react";

import aboutAsset from "@/assets/about-team-store.jpg.asset.json";
import { btn } from "@/components/site/buttons";
import { Reveal } from "@/components/site/Reveal";
import { Container, CtaBand, PageHero, SectionHeading } from "@/components/site/sections";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: seo(
      "About AMSAL Marketing — A Modern E-commerce Growth Partner",
      "AMSAL Marketing combines strategy, design, technology, and marketing to help ambitious brands grow online with confidence.",
    ),
  }),
  component: About,
});

const combines = [
  "E-commerce strategy",
  "Creative website design",
  "Shopify development",
  "Digital marketing",
  "SEO",
  "Conversion optimization",
  "Social commerce",
  "Platform integrations",
];

const values = [
  {
    icon: Lightbulb,
    title: "Creativity",
    text: "Fresh ideas and considered design that help your brand stand apart.",
  },
  {
    icon: Eye,
    title: "Transparency",
    text: "Clear communication about what we are doing, why, and how it is going.",
  },
  {
    icon: BarChart3,
    title: "Performance",
    text: "Decisions guided by what moves your business forward.",
  },
  {
    icon: Sprout,
    title: "Long-Term Growth",
    text: "Foundations built to keep working well beyond launch day.",
  },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Strategic E-commerce Solutions for Ambitious Brands."
        text="AMSAL Marketing is a modern e-commerce growth partner for businesses that want a stronger online presence and more revenue from it."
      >
        <Link to="/contact" className={btn.gold}>
          Book a Free Consultation
        </Link>
      </PageHero>

      <section className="py-24 md:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <img
              src={aboutAsset.url}
              alt="Three people at a table looking at a sample online store for a fictional pet, home and garden shop on a laptop and a phone"
              width={1536}
              height={1024}
              fetchPriority="high"
              className="aspect-[3/2] w-full object-cover"
            />
          </Reveal>
          <div>
            <SectionHeading eyebrow="Who We Are" title="Beautiful is not enough. It has to work." />
            <Reveal>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                AMSAL Marketing was created to help businesses turn their online presence into a
                powerful growth channel. We combine strategy, design, technology, and marketing to
                create digital experiences that are not only beautiful, but also effective.
              </p>
              <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {combines.map((c) => (
                  <li key={c} className="flex items-center gap-3 font-medium text-primary">
                    <span className="size-1.5 rotate-45 bg-gold" aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-primary py-24 text-primary-foreground md:py-32">
        <Container>
          <Reveal className="mx-auto max-w-4xl text-center">
            <p className="eyebrow text-gold">Our Mission</p>
            <blockquote className="mt-8 font-display text-3xl leading-tight md:text-5xl">
              “Our mission is to help ambitious brands build stronger digital experiences, reach the
              right customers, and grow with confidence.”
            </blockquote>
          </Reveal>
        </Container>
      </section>

      <section className="bg-surface py-24 md:py-32">
        <Container>
          <SectionHeading eyebrow="Our Values" title="What guides every project." />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 80}>
                <div className="h-full rounded-md bg-background p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <v.icon className="size-8 text-gold" strokeWidth={1.4} aria-hidden="true" />
                  <h3 className="mt-6 text-2xl text-primary">{v.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
