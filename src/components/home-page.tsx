"use client";

import { Logo } from "@/components/logo";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { motion, useReducedMotion } from "framer-motion";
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

export function HomePage() {
  const [status, setStatus] = useState("");
  const reduce = useReducedMotion();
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
        className="tech-grid relative flex min-h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden px-5 py-24 md:px-8"
      >
        {!reduce ? (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-transparent via-blue/10 to-transparent"
            animate={{ y: ["-10%", "110%"] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        ) : null}

        <div className="relative mx-auto w-full max-w-6xl">
          <Reveal className="mb-8 flex items-center gap-3 text-blue">
            <Logo className="h-12 w-12 md:h-14 md:w-14" />
            <span className="text-4xl font-bold tracking-[0.06em] md:text-6xl">
              EverGate
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="max-w-[16ch] text-[clamp(2.2rem,6vw,4.25rem)] font-semibold leading-[1.08] tracking-wide text-ink">
              Infrastructure. Delivered.
            </h1>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-6 max-w-xl text-lg text-muted md:text-xl">
              Professional smart-hands, IMAC, AI/software development, and data
              centre support — precise, reliable, always reachable.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
            <Button asChild className="font-mono uppercase tracking-[0.14em]">
              <Link href="#services">Our services</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="font-mono uppercase tracking-[0.14em]"
            >
              <Link href="#contact">Get in touch</Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <section
        id="services"
        className="border-t border-line bg-paper px-5 py-20 md:px-8 md:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue">
              Services
            </p>
            <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-wide text-ink md:text-4xl">
              What we deliver
            </h2>
          </Reveal>

          <div className="mt-12 divide-y divide-line border-y border-line">
            {SERVICES.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.05}>
                <article className="group grid gap-3 py-8 transition-colors hover:bg-white/80 md:grid-cols-[4.5rem_1fr] md:gap-8 md:py-9">
                  <span className="font-mono text-sm text-blue">
                    {service.id}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold tracking-wide text-ink transition-colors group-hover:text-blue md:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-muted">{service.body}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        className="border-t border-line bg-white px-5 py-20 md:px-8 md:py-24"
      >
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.85fr_1.15fr] md:items-center">
          <Reveal>
            <div className="relative flex aspect-square max-w-sm items-center justify-center border border-line bg-blue-soft">
              <div className="absolute inset-8 border border-blue/20" />
              <motion.div
                animate={reduce ? undefined : { rotate: [0, 2, -2, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              >
                <Logo className="relative h-24 w-24 text-blue" />
              </motion.div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue">
              About
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-wide text-ink md:text-4xl">
              A partner you can rely on
            </h2>
            <p className="mt-5 max-w-xl text-muted md:text-lg">
              EverGate connects physical infrastructure and digital delivery.
              From the data centre floor to custom software, we keep operations
              moving with clarity and care.
            </p>
            <p className="mt-4 max-w-xl text-muted md:text-lg">
              One signal. Steady access. Professional execution.
            </p>
          </Reveal>
        </div>
      </section>

      <section
        id="contact"
        className="border-t border-line bg-paper px-5 py-20 md:px-8 md:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue">
              Contact
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-wide text-ink md:text-4xl">
              Start a conversation
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-12 md:grid-cols-2">
            <Reveal className="space-y-6">
              <a
                href="mailto:info@evergate.uk"
                className="block border-b border-line pb-5 transition hover:border-blue"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  Email
                </span>
                <span className="mt-2 block text-2xl font-medium tracking-wide text-blue">
                  info@evergate.uk
                </span>
              </a>
              <a
                href="tel:+33743049439"
                className="block border-b border-line pb-5 transition hover:border-blue"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  Phone
                </span>
                <span className="mt-2 block text-2xl font-medium tracking-wide text-blue">
                  +33 7 43 04 94 39
                </span>
              </a>
              <p className="max-w-sm text-sm text-muted">
                Prefer email for briefs and tickets. Call for time-sensitive
                operational support.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <form className="space-y-4" onSubmit={onSubmit}>
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" autoComplete="name" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" name="message" rows={5} required />
                </div>
                <Button
                  type="submit"
                  className="font-mono uppercase tracking-[0.14em]"
                >
                  Send message
                </Button>
                {status ? (
                  <p className="font-mono text-xs text-blue">{status}</p>
                ) : null}
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      <footer className="border-t border-line bg-white px-5 py-6 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <Link href="#home" className="flex items-center gap-2 text-blue">
            <Logo className="h-6 w-6" />
            <span className="font-semibold tracking-[0.08em]">EverGate</span>
          </Link>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            © {year} EverGate
          </p>
        </div>
      </footer>
    </>
  );
}
