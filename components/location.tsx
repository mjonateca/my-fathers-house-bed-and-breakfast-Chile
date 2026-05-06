import { ArrowUpRight, MapPin } from "lucide-react";
import { FadeUp } from "@/components/motion";
import { contact } from "@/lib/data";

const near = [
  "Cerca de la playa",
  "Quinta Vergara y Parque Potrerillos a 10 minutos a pie",
  "Jardín Botánico Nacional a 2.2 km",
  "Palacio Vergara a 2.3 km",
  "Centro de Viña del Mar a 4.19 km"
];

export function Location() {
  return (
    <section id="ubicacion" className="bg-linen py-24 md:py-32">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <FadeUp className="rounded-[36px] bg-garden p-8 text-cream shadow-lift md:p-10">
          <MapPin className="h-10 w-10 text-sand" aria-hidden="true" />
          <h2 className="mt-6 font-serif text-5xl leading-tight">Viña del Mar, Chile</h2>
          <p className="mt-5 text-lg leading-8 text-cream/82">
            Cerca de la playa, Quinta Vergara y Parque Potrerillos. Una ubicación pensada para
            alternar descanso en la casa con paseos por la Ciudad Jardín.
          </p>
          <ul className="mt-8 grid gap-3">
            {near.map((item) => (
              <li key={item} className="rounded-2xl bg-cream/10 px-4 py-3 text-sm font-semibold text-cream/92">
                {item}
              </li>
            ))}
          </ul>
          <a
            href={contact.maps}
            target="_blank"
            rel="noreferrer"
            className="focus-ring mt-8 inline-flex items-center gap-2 rounded-full bg-sand px-5 py-3 font-bold text-garden transition hover:bg-terracotta hover:text-cream"
          >
            Cómo llegar <ArrowUpRight size={18} />
          </a>
        </FadeUp>

        <FadeUp delay={0.08} className="min-h-[460px] overflow-hidden rounded-[36px] bg-cream shadow-soft">
          <iframe
            title="Mapa de ubicación de My Father's House en Viña del Mar"
            src={contact.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full min-h-[460px] w-full border-0"
            aria-label="Mapa de Google Maps con la ubicación de My Father's House"
          />
        </FadeUp>
      </div>
    </section>
  );
}
