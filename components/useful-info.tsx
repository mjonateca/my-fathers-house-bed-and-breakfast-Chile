"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { FadeUp } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { usefulInfo } from "@/lib/data";

export function UsefulInfo() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <FadeUp>
          <SectionHeading
            eyebrow="Información útil"
            title="Detalles claros para coordinar una llegada tranquila"
            body="Horarios, mascotas, pagos y condiciones principales explicadas sin letra chica innecesaria."
          />
        </FadeUp>

        <div className="grid gap-3">
          {usefulInfo.map((item, index) => {
            const isOpen = open === index;
            return (
              <FadeUp key={item.title} delay={index * 0.025}>
                <div className="overflow-hidden rounded-[26px] bg-white shadow-soft">
                  <button
                    type="button"
                    className="focus-ring flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-bold text-garden"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : index)}
                  >
                    {item.title}
                    <ChevronDown className={`shrink-0 transition ${isOpen ? "rotate-180" : ""}`} size={20} />
                  </button>
                  {isOpen ? <p className="px-5 pb-5 leading-7 text-charcoal/70">{item.body}</p> : null}
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
