import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { btn } from "./buttons";
import { Reveal } from "./Reveal";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-6 lg:px-10", className)}>{children}</div>;
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
  className,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-2xl", className)}>
      <p className={cn("eyebrow flex items-center gap-3", light ? "text-gold" : "text-gold-deep")}>
        <span className="h-px w-10 bg-gold" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-5 text-4xl md:text-5xl",
          light ? "text-primary-foreground" : "text-primary",
        )}
      >
        {title}
      </h2>
      {text ? (
        <p
          className={cn(
            "mt-5 text-lg leading-relaxed",
            light ? "text-primary-foreground/75" : "text-muted-foreground",
          )}
        >
          {text}
        </p>
      ) : null}
    </Reveal>
  );
}

/** Navy banner at the top of every inner page. */
export function PageHero({
  eyebrow,
  title,
  text,
  children,
}: {
  eyebrow: string;
  title: string;
  text: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-primary text-primary-foreground">
      <Container className="py-20 md:py-28">
        <p className="eyebrow flex items-center gap-3 text-gold">
          <span className="h-px w-10 bg-gold" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="mt-6 max-w-4xl text-5xl md:text-6xl lg:text-7xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/75">{text}</p>
        {children ? <div className="mt-9 flex flex-wrap gap-4">{children}</div> : null}
      </Container>
    </section>
  );
}

/** Closing call to action used at the bottom of most pages. */
export function CtaBand({
  title = "Ready to Build a Better E-commerce Business?",
  text = "Let’s create a digital experience that attracts customers, builds trust, and drives sustainable growth.",
  label = "Start Your Project",
}: {
  title?: string;
  text?: string;
  label?: string;
}) {
  return (
    <section className="bg-navy-deep text-primary-foreground">
      <Container className="py-24 md:py-32">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="mx-auto block h-px w-16 bg-gold" aria-hidden="true" />
          <h2 className="mt-8 text-4xl md:text-6xl">{title}</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/75">
            {text}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className={btn.gold}>
              {label}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link to="/work" className={btn.outlineLight}>
              View Our Work
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/** Marks content that is a stand-in until the real thing is supplied. */
export function SampleNote({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 rounded-sm border border-gold/60 bg-gold/10 px-3 py-1.5 text-xs font-semibold text-accent-foreground",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-gold-deep" aria-hidden="true" />
      {children}
    </p>
  );
}
