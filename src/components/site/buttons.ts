const base =
  "inline-flex items-center justify-center gap-2 rounded-sm px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60";

/** Shared call-to-action styles so every button on the site matches. */
export const btn = {
  gold: `${base} bg-gold text-accent-foreground hover:-translate-y-0.5 hover:shadow-lift`,
  navy: `${base} bg-primary text-primary-foreground hover:-translate-y-0.5 hover:bg-navy-deep hover:shadow-lift`,
  outline: `${base} border border-primary/25 text-primary hover:border-primary hover:bg-primary hover:text-primary-foreground`,
  outlineLight: `${base} border border-primary-foreground/30 text-primary-foreground hover:border-gold hover:text-gold`,
};

export const textLink =
  "group inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline";
