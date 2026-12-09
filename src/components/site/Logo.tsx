import { cn } from "@/lib/utils";

export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg viewBox="0 0 64 64" className="size-9 shrink-0" aria-hidden="true">
        <rect
          width="64"
          height="64"
          rx="10"
          className={light ? "fill-primary-foreground/10" : "fill-primary"}
        />
        <path
          d="M32 13 15 51h7.2l3.6-8.6h12.4L41.8 51H49L32 13Zm0 14.6 3.6 9H28.4l3.6-9Z"
          className="fill-gold"
        />
      </svg>
      <span className="leading-none">
        <span
          className={cn(
            "block font-display text-xl font-semibold tracking-[0.18em]",
            light ? "text-primary-foreground" : "text-primary",
          )}
        >
          AMSAL
        </span>
        <span
          className={cn(
            "mt-1 block text-[0.6rem] font-semibold uppercase tracking-[0.34em]",
            light ? "text-gold" : "text-gold-deep",
          )}
        >
          Marketing
        </span>
      </span>
    </span>
  );
}
