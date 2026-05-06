import { quickFacts } from "@/lib/data";

export function QuickFacts() {
  return (
    <section aria-label="Información rápida" className="relative z-10 -mt-8">
      <div className="section-shell rounded-[32px] bg-cream p-3 shadow-soft">
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-6">
          {quickFacts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="rounded-[24px] bg-sand/35 p-4">
              <Icon className="mb-3 h-5 w-5 text-terracotta" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-charcoal/48">{label}</p>
              <p className="mt-1 font-semibold text-garden">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
