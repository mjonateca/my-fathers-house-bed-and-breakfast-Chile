import { ArrowRight, Check } from "lucide-react";
import { ImageWithFallback } from "@/components/image-with-fallback";
import { FadeUp } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { contact, rooms } from "@/lib/data";

export function Rooms() {
  return (
    <section id="habitaciones" className="bg-cream py-24 md:py-32">
      <div className="section-shell">
        <FadeUp>
          <SectionHeading
            eyebrow="Habitaciones"
            title="Habitaciones con vista al jardín o al mar"
            body="Opciones twin, doble y triple para viajar en pareja, con amigos o en familia, siempre con una escala íntima de hostal boutique."
          />
        </FadeUp>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {rooms.map((room, index) => (
            <FadeUp key={room.name} delay={index * 0.04}>
              <article className="group overflow-hidden rounded-[36px] bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div className="relative aspect-[16/10] overflow-hidden bg-garden">
                  <ImageWithFallback
                    src={room.image}
                    alt={room.alt}
                    fallbackLabel={room.feature}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-cream/92 px-4 py-2 text-sm font-bold text-garden backdrop-blur">
                    {room.feature}
                  </div>
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="font-serif text-3xl leading-tight text-garden">{room.name}</h3>
                  <p className="mt-4 leading-7 text-charcoal/70">{room.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {room.services.map((service) => (
                      <span key={service} className="inline-flex items-center gap-2 rounded-full bg-sand/42 px-3 py-2 text-sm font-semibold text-charcoal">
                        <Check size={15} className="text-terracotta" aria-hidden="true" />
                        {service}
                      </span>
                    ))}
                  </div>
                  <a
                    href={contact.whatsapp}
                    className="focus-ring mt-7 inline-flex items-center gap-2 rounded-full bg-garden px-5 py-3 font-bold text-cream transition hover:bg-terracotta"
                  >
                    Consultar esta habitación <ArrowRight size={17} />
                  </a>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
