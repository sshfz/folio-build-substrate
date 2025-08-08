"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "../utils/data";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div className="order-2 md:order-1">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">Designer and visual systems builder</h2>
          <p className="mt-4 text-muted leading-relaxed">
            I am a visual designer focused on building distinctive brand systems, editorial art direction, and expressive product visuals. I combine typographic discipline with cinematic composition and a restrained palette.
          </p>
          <div className="mt-6 grid sm:grid-cols-3 gap-4">
            <div className="card">
              <p className="text-sm text-muted">Selected Clients</p>
              <p className="mt-2 text-sm">Mono Labs, Rove, FWD Studio</p>
            </div>
            <div className="card">
              <p className="text-sm text-muted">Expertise</p>
              <p className="mt-2 text-sm">Brand Identity, Art Direction, Product Imagery</p>
            </div>
            <div className="card">
              <p className="text-sm text-muted">Currently</p>
              <p className="mt-2 text-sm">Freelance, open to collaborations</p>
            </div>
          </div>
        </div>
        <div className="order-1 md:order-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-inset ring-border shadow-soft">
            <img
              src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1200&auto=format&fit=crop"
              alt="Portrait of Ava at her studio"
              className="h-full w-full object-cover grayscale"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function PortfolioGrid() {
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".reveal-card");
      items.forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
              once: true
            },
            delay: i * 0.04
          }
        );
      });
    }, gridRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={gridRef} className="mx-auto max-w-6xl">
      <div className="flex items-end justify-between">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">Featured work</h2>
        <a href="#contact" className="group hidden sm:inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition">
          Get in touch
          <ArrowUpRight size={18} className="opacity-60 group-hover:opacity-100" />
        </a>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {projects.map((p) => (
          <a key={p.id} href={p.link} target="_blank" rel="noreferrer" className="reveal-card group overflow-hidden rounded-2xl ring-1 ring-inset ring-border bg-surface/40 hover:bg-surface transition shadow-soft">
            <div className="relative aspect-[16/11] overflow-hidden">
              <img src={p.image} alt={p.imageAlt} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] grayscale" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
              <div className="absolute left-4 top-4 rounded-full bg-accent/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-glow">{p.year}</div>
            </div>
            <div className="p-5 md:p-6">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full bg-surface/60 px-2 py-1 ring-1 ring-inset ring-border">{t}</span>
                ))}
              </div>
              <h3 className="mt-3 text-lg md:text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted line-clamp-2">{p.description}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export function ContactSection() {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="rounded-3xl bg-surface/60 ring-1 ring-inset ring-border shadow-soft p-8 md:p-12 text-center">
        <p className="text-sm uppercase tracking-widest text-muted">Let’s collaborate</p>
        <h3 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">Have a project worth remembering?</h3>
        <p className="mt-4 text-muted max-w-2xl mx-auto">
          I partner with teams to build visual systems that scale across brand, product, and experiential touchpoints. I keep the palette monochrome and let one accent do the talking.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a href="mailto:hello@avamorrow.design" className="btn btn-accent">Email me</a>
          <a href="https://cal.com" target="_blank" rel="noreferrer" className="btn ring-1 ring-inset ring-border bg-surface/50 text-foreground hover:bg-surface">Book a call</a>
        </div>
      </div>
    </div>
  );
}
