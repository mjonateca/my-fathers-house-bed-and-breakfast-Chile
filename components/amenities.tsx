import { FadeUp } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { amenityGroups } from "@/lib/data";

export function Amenities() {
  return (
    <section id="servicios" className="bg-garden py-24 text-cream md:py-32">
      <div className="section-shell">
        <FadeUp>
          <SectionHeading
            eyebrow="Servicios"
            title="Desayunos tranquilos, tardes de piscina y noches de descanso"
            body="Servicios reales del alojamiento, organizados para que el visitante encuentre rápido lo que necesita antes de reservar."
            tone="light"
          />
        </FadeUp>

        <div className="mt-12 grid gap-5 lg:grid-cols-4">
          {amenityGroups.map((group, groupIndex) => (
            <FadeUp key={group.title} delay={groupIndex * 0.05}>
              <div className="h-full rounded-[32px] border border-cream/14 bg-cream/8 p-5 backdrop-blur transition hover:-translate-y-1 hover:bg-cream/12">
                <h3 className="font-serif text-3xl text-sand">{group.title}</h3>
                <div className="mt-5 grid gap-3">
                  {group.items.map(({ icon: Icon, title }) => (
                    <div key={title} className="flex items-start gap-3 rounded-2xl bg-cream/10 p-3">
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand text-garden">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <p className="text-sm font-semibold leading-6 text-cream/90">{title}</p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
