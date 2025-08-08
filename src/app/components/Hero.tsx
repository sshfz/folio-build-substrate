"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export function Hero() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-line-1", { y: 60, opacity: 0, duration: 1 })
        .from(".hero-line-2", { y: 60, opacity: 0, duration: 1 }, "-=0.6")
        .from(".hero-cta", { y: 30, opacity: 0, duration: 0.8 }, "-=0.4");
      gsap.fromTo(
        ".accent-orb",
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 0.35, duration: 1.2, ease: "power2.out" }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen flex items-center gradient-noise overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=1920&auto=format&fit=crop"
          alt="Abstract fabric textures"
          className="h-full w-full object-cover opacity-50 mix-blend-luminosity grayscale"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/30 to-background" />
      </div>

      <div className="pointer-events-none absolute -z-0 right-[-10%] top-[10%] h-[50vh] w-[50vh] rounded-full bg-accent blur-3xl opacity-30 accent-orb" />

      <div className="section-pad w-full">
        <div className="max-w-6xl">
          <h1 className="hero-line-1 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[0.95] tracking-tight">
            Visual design for brave brands
          </h1>
          <p className="hero-line-2 mt-6 max-w-2xl text-balance text-base sm:text-lg text-muted">
            I craft monochrome systems with a single pulse of color. From brand identities to digital visuals, I aim for clarity, emotion, and lasting recall.
          </p>
          <div className="hero-cta mt-10 flex flex-wrap items-center gap-4">
            <a href="#work" className="btn btn-accent">View my work</a>
            <a href="#about" className="pointer-events-auto inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 rounded">
              About me
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
