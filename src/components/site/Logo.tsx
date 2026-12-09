import logoSymbol from "@/assets/logo-symbol.png";
import { cn } from "@/lib/utils";

export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <img
        src={logoSymbol}
        alt=""
        width={36}
        height={36}
        decoding="async"
        className={cn("size-9 shrink-0 rounded-full", light && "ring-1 ring-primary-foreground/25")}
      />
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
