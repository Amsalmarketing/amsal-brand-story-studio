import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navLinks } from "@/lib/site-data";
import { btn } from "./buttons";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-6 px-6 lg:px-10">
        <Link to="/" aria-label="AMSAL Marketing home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-4 md:flex lg:gap-6 xl:gap-7">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="relative py-2 text-sm whitespace-nowrap font-medium text-primary/75 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:text-primary hover:after:scale-x-100 data-[status=active]:text-primary data-[status=active]:after:scale-x-100"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/contact" className={`${btn.navy} px-5 py-3 max-sm:hidden md:max-xl:hidden`}>
            Book a Consultation
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="inline-flex size-11 items-center justify-center rounded-sm border border-border text-primary md:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full border-none bg-primary p-8 text-primary-foreground sm:max-w-md"
            >
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Logo light />
              <nav aria-label="Mobile" className="mt-12 flex flex-col">
                {navLinks.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    activeOptions={{ exact: l.to === "/" }}
                    className="border-b border-primary-foreground/10 py-4 font-display text-2xl text-primary-foreground transition-colors hover:text-gold data-[status=active]:text-gold"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className={`${btn.gold} mt-10 w-full`}
              >
                Book a Consultation
              </Link>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
