"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { ImageWithFallback } from "@/components/image-with-fallback";
import { FadeUp, MotionButton } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { galleryImages } from "@/lib/data";

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const current = active === null ? null : galleryImages[active];

  useEffect(() => {
    if (active === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((value) => (value === null ? value : (value + 1) % galleryImages.length));
      if (event.key === "ArrowLeft") setActive((value) => (value === null ? value : (value - 1 + galleryImages.length) % galleryImages.length));
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active]);

  return (
    <section id="galeria" className="bg-linen py-24 md:py-32">
      <div className="section-shell">
        <FadeUp>
          <SectionHeading
            eyebrow="Galería"
            title="La casa en imágenes reales"
            body="Exterior, piscina, habitaciones, jardín, terraza, sauna y espacios comunes preparados para mostrar las fotos reales del hostal."
          />
        </FadeUp>

        <div className="mt-12 grid auto-rows-[230px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {galleryImages.map((image, index) => (
            <FadeUp
              key={image.src}
              delay={index * 0.025}
              className={image.tall ? "sm:row-span-2" : index === 2 ? "lg:col-span-2" : ""}
            >
              <MotionButton
                type="button"
                aria-label={`Abrir imagen: ${image.label}`}
                className="focus-ring group relative h-full w-full overflow-hidden rounded-[32px] bg-garden text-left shadow-soft"
                whileHover={{ y: -6 }}
                onClick={() => setActive(index)}
              >
                <ImageWithFallback
                  src={image.src}
                  alt={image.alt}
                  fallbackLabel={image.label}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/8 to-transparent" />
                <span className="absolute bottom-4 left-4 rounded-full bg-cream/90 px-4 py-2 text-sm font-bold text-garden backdrop-blur">
                  {image.label}
                </span>
              </MotionButton>
            </FadeUp>
          ))}
        </div>
      </div>

      {current ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-charcoal/88 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={current.label}
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            className="focus-ring absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-cream text-garden shadow-soft"
            aria-label="Cerrar galería"
            onClick={() => setActive(null)}
          >
            <X size={22} />
          </button>
          <div className="relative h-[78vh] w-full max-w-6xl overflow-hidden rounded-[32px] bg-garden" onClick={(event) => event.stopPropagation()}>
            <ImageWithFallback
              src={current.src}
              alt={current.alt}
              fallbackLabel={current.label}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}
