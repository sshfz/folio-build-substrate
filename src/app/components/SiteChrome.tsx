"use client";
import React, { useEffect, useState } from "react";
import Lenis from "@studio-freight/lenis";
import { ArrowUpRight, Menu, X } from "lucide-react";

export function UIProviders({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    return () => {
      lenis.stop();
    };
  }, []);

  return <>{children}</>;
}

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" }
];

export function SiteNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) document.body.classList.add("overflow-hidden");
    else document.body.classList.remove("overflow-hidden");
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="flex items-center justify-between px-6 sm:px-8 md:px-10 lg:px-16 py-6">
        <a href="#home" className="blend-diff inline-flex items-center gap-3 font-semibold tracking-wider">
          <span className="relative inline-flex h-3 w-3 rounded-full bg-accent shadow-glow" />
          <span className="uppercase text-xs">Ava Morrow</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="blend-diff text-sm uppercase tracking-wider hover:opacity-80 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          aria-label="Open Menu"
          className="md:hidden blend-diff inline-flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-white/20 hover:bg-white/10 transition"
          onClick={() => setOpen(true)}
        >
          <Menu size={20} />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-surface/80 backdrop-blur-sm">
          <div className="flex items-center justify-between px-6 sm:px-8 md:px-10 lg:px-16 py-6">
            <span className="text-sm font-semibold">Menu</span>
            <button
              aria-label="Close Menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-border hover:bg-surface transition"
              onClick={() => setOpen(false)}
            >
              <X size={20} />
            </button>
          </div>
          <div className="px-6 sm:px-8 md:px-10 lg:px-16 py-8">
            <div className="grid gap-6 text-lg">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl bg-surface/60 p-5 ring-1 ring-inset ring-border hover:bg-surface transition"
                >
                  <span className="font-medium">{item.label}</span>
                  <ArrowUpRight className="text-accent" size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export function StickyFooter() {
  return (
    <footer className="fixed bottom-0 inset-x-0 z-40">
      <div className="mx-4 mb-4 rounded-2xl bg-surface/60 backdrop-blur-md ring-1 ring-inset ring-border shadow-soft">
        <div className="section-pad py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-muted">Available for select collaborations in Q4. Based in Amsterdam.</p>
          <div className="flex items-center gap-3">
            <a href="mailto:hello@avamorrow.design" className="btn btn-accent h-10 px-4 py-2 text-xs">Email</a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-xs text-muted hover:text-foreground transition">
              <span>Instagram</span>
              <ArrowUpRight className="opacity-60 group-hover:opacity-100 transition" size={16} />
            </a>
            <a href="https://www.behance.net" target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-xs text-muted hover:text-foreground transition">
              <span>Behance</span>
              <ArrowUpRight className="opacity-60 group-hover:opacity-100 transition" size={16} />
            </a>
            <a href="https://dribbble.com" target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-xs text-muted hover:text-foreground transition">
              <span>Dribbble</span>
              <ArrowUpRight className="opacity-60 group-hover:opacity-100 transition" size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
