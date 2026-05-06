import { Facebook, Instagram, Mail } from "lucide-react";
import { contact, navItems } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-charcoal py-12 text-cream">
      <div className="section-shell grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <p className="font-serif text-3xl">My Father&apos;s House</p>
          <p className="mt-3 max-w-sm leading-7 text-cream/68">
            Bed & Breakfast pet friendly cerca de Quinta Vergara, en Viña del Mar, Chile.
          </p>
        </div>

        <nav aria-label="Links internos" className="grid gap-2">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="focus-ring text-sm font-semibold text-cream/74 hover:text-sand">
              {item.label}
            </a>
          ))}
        </nav>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-sand">Contacto</p>
          <a href={`mailto:${contact.email}`} className="focus-ring mt-4 inline-flex items-center gap-2 text-cream/76 hover:text-sand">
            <Mail size={17} /> {contact.email}
          </a>
          <div className="mt-5 flex gap-3">
            <a href="#" aria-label="Instagram" className="focus-ring flex h-10 w-10 items-center justify-center rounded-full bg-cream/10 text-cream hover:bg-terracotta">
              <Instagram size={18} />
            </a>
            <a href="#" aria-label="Facebook" className="focus-ring flex h-10 w-10 items-center justify-center rounded-full bg-cream/10 text-cream hover:bg-terracotta">
              <Facebook size={18} />
            </a>
          </div>
        </div>
      </div>
      <div className="section-shell mt-10 border-t border-cream/10 pt-6 text-sm text-cream/48">
        © 2026 My Father&apos;s House. Viña del Mar, Chile.
      </div>
    </footer>
  );
}
