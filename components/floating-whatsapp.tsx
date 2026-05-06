"use client";

import { MessageCircle } from "lucide-react";
import { contact } from "@/lib/data";

export function FloatingWhatsapp() {
  return (
    <a
      href={contact.whatsapp}
      className="focus-ring fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition hover:-translate-y-1"
      aria-label="Escribir por WhatsApp"
    >
      <MessageCircle size={25} />
    </a>
  );
}
