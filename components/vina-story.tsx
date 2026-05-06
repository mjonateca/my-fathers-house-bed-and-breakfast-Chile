import { FadeUp } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { nearbyPlaces } from "@/lib/data";

export function VinaStory() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <FadeUp>
            <SectionHeading
              eyebrow="Viña del Mar, Ciudad Jardín"
              title="Una casa conectada con jardines, palacios y costa"
              body="Viña del Mar nació como ciudad-balneario a fines del siglo XIX, ligada a José Francisco Vergara y a la antigua hacienda La Viña del Mar. Hoy conserva una identidad hecha de playa, jardines, vida cultural y arquitectura patrimonial."
            />
            <p className="mt-6 text-lg leading-8 text-charcoal/72">
              Desde la casa, la estadía se conecta naturalmente con esa memoria: caminar hacia
              Quinta Vergara, acercarse al Palacio Vergara, respirar naturaleza en el Jardín
              Botánico Nacional o terminar el día junto al borde costero.
            </p>
          </FadeUp>

          <div className="grid gap-4 sm:grid-cols-2">
            {nearbyPlaces.map(({ icon: Icon, name, detail, meta }, index) => (
              <FadeUp key={name} delay={index * 0.04}>
                <article className="h-full rounded-[32px] bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sand text-garden">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-3xl text-garden">{name}</h3>
                  <p className="mt-3 leading-7 text-charcoal/70">{detail}</p>
                  <p className="mt-5 text-sm font-bold uppercase tracking-[0.16em] text-terracotta">{meta}</p>
                </article>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
