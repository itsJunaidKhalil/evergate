"use client";

import { AboutLogo } from "@/components/about-logo";
import { Brand } from "@/components/brand";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";

const SERVICES = [
  {
    id: "01",
    title: "Smart-hands support",
    body: "On-site technicians for reboots, cabling, hardware swaps, and remote-guided work — presence on the floor when you need it.",
  },
  {
    id: "02",
    title: "IMAC",
    body: "Install, Move, Add, Change with clean staging, racking, labelling, and structured change windows.",
  },
  {
    id: "03",
    title: "AI / software development",
    body: "Custom applications, integrations, and AI-assisted workflows built for real operational load.",
  },
  {
    id: "04",
    title: "Data centre support",
    body: "Day-to-day facility coverage, escalations, and coordinated maintenance across your environments.",
  },
] as const;

const FOCUS_AREAS = [
  "Data centres",
  "Enterprise IT",
  "Software delivery",
] as const;

/** Footer links exclude Contact — the footer has a dedicated contact column. */
const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
] as const;

export function HomePage() {
  const [status, setStatus] = useState("");
  const year = new Date().getFullYear();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const subject = encodeURIComponent(`EverGate enquiry — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );
    setStatus("Opening your email client…");
    window.location.href = `mailto:info@evergate.uk?subject=${subject}&body=${body}`;
    event.currentTarget.reset();
  };

  return (
    <>
      <section
        id="home"
        className="tech-grid relative flex min-h-[calc(100svh-var(--header-h))] flex-col justify-center overflow-hidden px-4 py-16 sm:px-6 sm:py-20 md:px-8 md:py-24"
      >
        <div
          aria-hidden
          className="eg-hero-scan pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-blue/10 to-transparent"
        />

        <div className="relative mx-auto w-full max-w-6xl">
          <Reveal className="mb-6 sm:mb-8">
            <span className="inline-flex items-center gap-2.5 border border-blue/25 bg-white/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-blue backdrop-blur-sm sm:px-4 sm:text-xs">
              <span
                aria-hidden
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
              />
              Infrastructure &amp; digital services
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="max-w-[20ch] text-[clamp(2.4rem,8.5vw,5.25rem)] font-semibold leading-[1.04] text-ink">
              Infrastructure.
              <br />
              <span className="text-blue">Delivered.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:mt-6 sm:text-lg md:text-xl">
              Professional smart-hands, IMAC, AI/software development, and data
              centre support — precise, reliable, always reachable.
            </p>
          </Reveal>

          <Reveal
            delay={0.2}
            className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:flex-wrap"
          >
            <Button
              asChild
              className="w-full font-mono uppercase tracking-[0.14em] sm:w-auto"
            >
              <Link href="#services">Our services</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="w-full font-mono uppercase tracking-[0.14em] sm:w-auto"
            >
              <Link href="#contact">Get in touch</Link>
            </Button>
          </Reveal>

          <Reveal delay={0.26}>
            <ul className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5 sm:mt-12 sm:gap-x-8">
              {FOCUS_AREAS.map((area) => (
                <li
                  key={area}
                  className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted sm:text-xs"
                >
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 shrink-0 bg-blue"
                  />
                  {area}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section
        id="services"
        className="border-t border-line bg-paper px-4 py-14 sm:px-6 sm:py-20 md:px-8 md:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue">
              Services
            </p>
            <h2 className="mt-3 max-w-xl text-2xl font-semibold text-ink sm:text-3xl md:text-4xl">
              What we deliver
            </h2>
          </Reveal>

          <div className="mt-8 -mx-4 divide-y divide-line border-y border-line sm:mt-10 md:mt-12">
            {SERVICES.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.05}>
                <article className="group relative flex items-start gap-4 px-4 py-6 transition-colors duration-200 hover:bg-white sm:gap-6 sm:px-6 sm:py-8">
                  <span
                    aria-hidden
                    className="absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-blue transition-transform duration-300 group-hover:scale-y-100"
                  />
                  <span className="mt-[0.3rem] w-7 shrink-0 font-mono text-sm leading-none tabular-nums text-blue/70 transition-colors group-hover:text-blue sm:mt-[0.35rem] sm:w-9 sm:text-base">
                    {service.id}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-blue sm:text-xl md:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                      {service.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        className="border-t border-line bg-white px-4 py-14 sm:px-6 sm:py-20 md:px-8 md:py-24"
      >
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-14">
          <Reveal>
            <AboutLogo />
          </Reveal>

          <Reveal delay={0.1}>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue">
              About
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-ink sm:text-3xl md:text-4xl">
              A partner you can rely on
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:mt-5 sm:text-lg">
              EverGate connects physical infrastructure and digital delivery.
              From the data centre floor to custom software, we keep operations
              moving with clarity and care.
            </p>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted sm:mt-4 sm:text-lg">
              One signal. Steady access. Professional execution.
            </p>

            <Button
              asChild
              variant="outline"
              className="mt-7 w-full font-mono uppercase tracking-[0.14em] sm:mt-8 sm:w-auto"
            >
              <Link href="#contact">Work with us</Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <section
        id="contact"
        className="border-t border-line bg-paper px-4 py-14 sm:px-6 sm:py-20 md:px-8 md:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue">
              Contact
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-ink sm:text-3xl md:text-4xl">
              Start a conversation
            </h2>
          </Reveal>

          <div className="mt-8 grid gap-10 sm:mt-10 md:mt-12 md:grid-cols-2 md:gap-12">
            <Reveal className="space-y-4">
              <a
                href="mailto:info@evergate.uk"
                className="group flex items-start gap-4 border border-line bg-white p-4 transition-colors hover:border-blue/40 hover:bg-blue-soft/40 sm:p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-blue/25 bg-blue-soft text-blue">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    Email
                  </span>
                  <span className="mt-1 block break-words text-lg font-medium text-blue sm:text-xl">
                    info@evergate.uk
                  </span>
                </span>
              </a>

              <a
                href="tel:+33743049439"
                className="group flex items-start gap-4 border border-line bg-white p-4 transition-colors hover:border-blue/40 hover:bg-blue-soft/40 sm:p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-blue/25 bg-blue-soft text-blue">
                  <Phone className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    Phone
                  </span>
                  <span className="mt-1 block text-lg font-medium text-blue sm:text-xl">
                    +33 7 43 04 94 39
                  </span>
                </span>
              </a>

              <p className="max-w-sm pt-1 text-sm leading-relaxed text-muted">
                Prefer email for briefs and tickets. Call for time-sensitive
                operational support.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <form className="space-y-4" onSubmit={onSubmit} noValidate={false}>
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="What do you need help with?"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full font-mono uppercase tracking-[0.14em] sm:w-auto"
                >
                  Send message
                </Button>
                <p
                  aria-live="polite"
                  className="min-h-4 font-mono text-xs text-blue"
                >
                  {status}
                </p>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      <footer className="border-t border-line bg-white px-4 py-10 sm:px-6 sm:py-12 md:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr] md:gap-12">
            <div>
              <Link href="#home" aria-label="EverGate Technologies — home">
                <Brand size="sm" />
              </Link>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
                Smart-hands, IMAC, AI/software development, and data centre
                support.
              </p>
            </div>

            <nav aria-label="Footer">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink">
                Navigate
              </p>
              <ul className="mt-3 space-y-2">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted transition-colors hover:text-blue"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink">
                Contact
              </p>
              <ul className="mt-3 space-y-2">
                <li>
                  <a
                    href="mailto:info@evergate.uk"
                    className="break-words text-sm text-muted transition-colors hover:text-blue"
                  >
                    info@evergate.uk
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+33743049439"
                    className="text-sm text-muted transition-colors hover:text-blue"
                  >
                    +33 7 43 04 94 39
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-line pt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              © {year} EverGate. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
