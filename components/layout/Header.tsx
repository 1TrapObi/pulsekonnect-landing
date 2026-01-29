"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";

import { NAV_LINKS } from "@/lib/constants";
import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={
        "sticky top-0 z-40 transition-all " +
        (scrolled ? "bg-white/90 shadow-sm backdrop-blur" : "bg-transparent")
      }
    >
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <div className="h-8 w-8 rounded bg-primary" aria-hidden="true" />
            <span>PulseKonnect AI</span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <Link
              href="https://app.pulsekonnect.com/login"
              className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-foreground"
            >
              Login
            </Link>
            <Link href="/contact">
              <Button variant="primary" size="sm" aria-label="Book a demo">
                Book a Demo
              </Button>
            </Link>
          </div>

          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <button
                  aria-label="Open menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <SheetHeader>
                  <SheetTitle>PulseKonnect AI</SheetTitle>
                </SheetHeader>
                <div className="mt-6 flex flex-col gap-4">
                  {NAV_LINKS.map((link) => (
                    <Link key={link.href} href={link.href} className="text-sm font-medium">
                      {link.label}
                    </Link>
                  ))}
                  <div className="mt-2 h-px bg-border" />
                  <Link href="https://app.pulsekonnect.com/login" className="text-sm font-medium">
                    Login
                  </Link>
                  <Link href="/contact">
                    <Button className="w-full" variant="primary" size="sm">
                      Book a Demo
                    </Button>
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </Container>
    </header>
  );
}
