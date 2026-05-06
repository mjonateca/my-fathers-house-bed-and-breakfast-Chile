import { Car, Coffee, PawPrint, Waves } from "lucide-react";
import { FadeUp } from "@/components/motion";
import { ImageWithFallback } from "@/components/image-with-fallback";
import { SectionHeading } from "@/components/section-heading";

const cards = [
  { icon: Waves, text: "Piscina para tardes soleadas" },
  { icon: Coffee, text: "Desayunos tranquilos" },
  { icon: PawPrint, text: "Pet friendly sin costo adicional" },
  { icon: Car, text: "Estacionamiento gratis" }
];

export function AboutHouse() {
  return (
    <section id="la-casa" className="bg-cream py-24 md:py-32">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <FadeUp>
          <SectionHeading
            eyebrow="La casa"
            title="Despierta entre jardines, historia y brisa costera"
            body="En My Father’s House, Viña del Mar se vive con calma: jardines para respirar, terraza para compartir, piscina para tardes soleadas y espacios cálidos para descansar después de recorrer la Ciudad Jardín."
          />
          <p className="mt-6 max-w-2xl text-lg leading-8 text-charcoal/72">
            La experiencia se siente íntima y familiar, con el ritmo de un bed & breakfast:
            desayuno diario, áreas comunes acogedoras y una ubicación que conecta la casa con
            Quinta Vergara, Parque Potrerillos y la costa.
          </p>
        </FadeUp>

        <FadeUp delay={0.08} className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[40px] shadow-lift">
            <ImageWithFallback
              src="/images/hostal/jardin-01.jpg"
              alt="Jardín de My Father's House con espacios verdes para descansar"
              fallbackLabel="Jardín del hostal"
              fill
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-8 left-4 right-4 grid gap-3 rounded-[28px] bg-cream/94 p-4 shadow-soft backdrop-blur sm:grid-cols-2">
            {cards.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 rounded-2xl bg-sand/36 p-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-garden text-cream">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <p className="text-sm font-semibold text-charcoal">{text}</p>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
