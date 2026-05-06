import { MessageCircle } from "lucide-react";
import { FadeUp } from "@/components/motion";
import { ImageWithFallback } from "@/components/image-with-fallback";
import { contact } from "@/lib/data";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-garden py-24 text-cream md:py-32">
      <div className="absolute inset-0">
        <ImageWithFallback
          src="/images/hostal/piscina-01.jpg"
          alt="Piscina y jardín de My Father's House para una pausa en Viña del Mar"
          fallbackLabel="Piscina y jardín"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/78 via-garden/66 to-garden/20" />
      </div>
      <FadeUp className="section-shell relative z-10">
        <div className="max-w-3xl">
          <h2 className="font-serif text-5xl leading-tight md:text-7xl">
            Tu próxima pausa en la Ciudad Jardín empieza aquí
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-cream/86">
            Piscina, desayuno, terraza, jardín y la calidez de una casa pensada para descansar.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={contact.whatsapp}
              className="focus-ring inline-flex items-center justify-center rounded-full bg-terracotta px-6 py-4 font-bold text-cream shadow-lift transition hover:-translate-y-1 hover:bg-cream hover:text-garden"
            >
              Consultar disponibilidad
            </a>
            <a
              href={contact.whatsapp}
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-cream/35 bg-cream/12 px-6 py-4 font-bold text-cream backdrop-blur transition hover:-translate-y-1 hover:bg-cream hover:text-garden"
            >
              <MessageCircle size={18} /> Escribir por WhatsApp
            </a>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}
