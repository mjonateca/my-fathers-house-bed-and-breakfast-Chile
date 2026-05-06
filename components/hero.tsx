"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ImageWithFallback } from "@/components/image-with-fallback";
import { contact, heroHighlights } from "@/lib/data";

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 90]);

  return (
    <section id="inicio" className="relative min-h-[760px] overflow-hidden bg-garden text-cream">
      <motion.div className="absolute inset-0" style={{ y }}>
        <ImageWithFallback
          src="/images/hostal/exterior-01.jpg"
          alt="Exterior de My Father's House rodeado de jardines en Viña del Mar"
          fallbackLabel="Exterior del hostal"
          fill
          priority
          sizes="100vw"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/78 via-garden/58 to-charcoal/18" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-cream to-transparent" />

      <div className="section-shell relative z-10 flex min-h-[760px] flex-col justify-end pb-16 pt-32 md:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <p className="mb-5 inline-flex rounded-full border border-cream/30 bg-cream/14 px-4 py-2 text-sm font-bold backdrop-blur">
            Bed & Breakfast en Viña del Mar
          </p>
          <h1 className="text-balance font-serif text-6xl leading-[0.95] md:text-8xl">
            My Father&apos;s House
            <span className="mt-3 block text-4xl leading-tight text-sand md:text-6xl">
              Un refugio familiar entre jardines, historia y mar
            </span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-cream/88 md:text-xl">
            Hospédate en una casa cálida cerca de Quinta Vergara, con piscina, desayuno diario,
            sauna, terraza, estacionamiento y espacios pensados para descansar.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={contact.whatsapp}
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-4 font-bold text-cream shadow-lift transition hover:-translate-y-1 hover:bg-cream hover:text-garden"
            >
              Consultar disponibilidad <ArrowRight size={18} />
            </a>
            <a
              href="#habitaciones"
              className="focus-ring inline-flex items-center justify-center rounded-full border border-cream/35 bg-cream/12 px-6 py-4 font-bold text-cream backdrop-blur transition hover:-translate-y-1 hover:bg-cream hover:text-garden"
            >
              Ver habitaciones
            </a>
          </div>
        </motion.div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {heroHighlights.map((item) => (
            <div key={item} className="rounded-3xl border border-cream/20 bg-cream/12 px-4 py-3 text-sm font-semibold backdrop-blur">
              {item}
            </div>
          ))}
        </div>

        <a
          href="#la-casa"
          className="focus-ring absolute bottom-5 right-4 hidden h-12 w-12 items-center justify-center rounded-full border border-garden/20 bg-cream text-garden shadow-soft md:flex"
          aria-label="Bajar a la siguiente sección"
        >
          <ChevronDown size={22} />
        </a>
      </div>
    </section>
  );
}
