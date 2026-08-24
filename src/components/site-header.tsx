"use client";

import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Mail, Menu, Phone } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

/** All sections — used for scroll-spy and the mobile menu. */
const SECTIONS = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;

/** Desktop links exclude Contact, which lives in the CTA button instead. */
const NAV = SECTIONS.filter((item) => item.href !== "#contact");

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = SECTIONS.map((item) =>
      document.querySelector<HTMLElement>(item.href),
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors ${
        scrolled
          ? "border-line bg-white/95 backdrop-blur-md"
          : "border-transparent bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-[var(--header-h)] max-w-6xl items-center justify-between px-4 sm:px-6 md:px-8">
        <Link href="#home" aria-label="EverGate Technologies — home">
          <Brand size="md" />
        </Link>

        <nav className="hidden items-center gap-7 md:flex lg:gap-8">
          {NAV.map((item) => {
            const isActive = active === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={`relative py-1 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                  isActive ? "text-blue" : "text-muted hover:text-blue"
                }`}
              >
                {item.label}
                <span
                  aria-hidden
                  className={`absolute -bottom-0.5 left-0 h-[2px] w-full origin-left bg-blue transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
          <Button
            asChild
            size="sm"
            className="font-mono uppercase tracking-[0.14em]"
            aria-current={active === "#contact" ? "true" : undefined}
          >
            <Link href="#contact">Contact</Link>
          </Button>
        </nav>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetTitle asChild>
              <div>
                <span className="sr-only">EverGate Technologies</span>
                <Brand size="sm" />
              </div>
            </SheetTitle>

            <nav className="mt-4 flex flex-col gap-1">
              {SECTIONS.map((item) => (
                <SheetClose asChild key={item.href}>
                  <Link
                    href={item.href}
                    className={`border-b border-line py-3 text-xl font-semibold transition-colors ${
                      active === item.href
                        ? "text-blue"
                        : "text-ink hover:text-blue"
                    }`}
                  >
                    {item.label}
                  </Link>
                </SheetClose>
              ))}
            </nav>

            <div className="mt-auto space-y-3 border-t border-line pt-5">
              <a
                href="mailto:info@evergate.uk"
                className="flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-blue"
              >
                <Mail className="h-4 w-4 shrink-0 text-blue" />
                info@evergate.uk
              </a>
              <a
                href="tel:+33743049439"
                className="flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-blue"
              >
                <Phone className="h-4 w-4 shrink-0 text-blue" />
                +33 7 43 04 94 39
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
