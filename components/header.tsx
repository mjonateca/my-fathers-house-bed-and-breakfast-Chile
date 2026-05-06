"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { contact, navItems } from "@/lib/data";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-cream/92 py-3 shadow-soft backdrop-blur-xl" : "bg-transparent py-5"
      }`}
    >
      <div className="section-shell flex items-center justify-between">
        <a
          href="#inicio"
          className={`focus-ring font-serif text-2xl leading-none transition-colors ${
            scrolled || open ? "text-garden" : "text-cream"
          }`}
        >
          My Father&apos;s House
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`focus-ring text-sm font-semibold transition-colors hover:text-terracotta ${
                scrolled ? "text-charcoal" : "text-cream"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={contact.whatsapp}
          className="focus-ring hidden rounded-full bg-terracotta px-5 py-3 text-sm font-bold text-cream shadow-lift transition hover:-translate-y-0.5 hover:bg-garden lg:inline-flex"
        >
          Consultar disponibilidad
        </a>

        <button
          type="button"
          className={`focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden ${
            scrolled || open ? "bg-garden text-cream" : "bg-cream/16 text-cream backdrop-blur"
          }`}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {open ? (
        <div className="section-shell mt-4 rounded-[28px] bg-cream p-4 shadow-lift lg:hidden">
          <nav className="grid gap-1" aria-label="Menú mobile">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="focus-ring rounded-2xl px-4 py-3 font-semibold text-charcoal hover:bg-sand/45"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={contact.whatsapp}
              className="focus-ring mt-2 rounded-2xl bg-garden px-4 py-3 text-center font-bold text-cream"
              onClick={() => setOpen(false)}
            >
              Consultar disponibilidad
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
