import {
  Bath,
  BedDouble,
  Bike,
  Car,
  Coffee,
  Flame,
  Flower2,
  Landmark,
  Leaf,
  MapPin,
  PawPrint,
  Plane,
  Sailboat,
  ShieldCheck,
  ShowerHead,
  Sparkles,
  Ticket,
  Trees,
  Umbrella,
  Waves,
  Wifi
} from "lucide-react";

export const navItems = [
  { label: "La casa", href: "#la-casa" },
  { label: "Galería", href: "#galeria" },
  { label: "Habitaciones", href: "#habitaciones" },
  { label: "Servicios", href: "#servicios" },
  { label: "Ubicación", href: "#ubicacion" }
];

export const heroHighlights = [
  "Piscina",
  "Desayuno diario",
  "Pet friendly",
  "Estacionamiento gratis",
  "Cerca de Quinta Vergara"
];

export const quickFacts = [
  { icon: MapPin, label: "Centro", value: "A 4.19 km" },
  { icon: ShieldCheck, label: "Check-in", value: "14:00-23:00" },
  { icon: Coffee, label: "Desayuno", value: "09:00-11:00" },
  { icon: Wifi, label: "Wi-Fi", value: "Zonas comunes" },
  { icon: Leaf, label: "Ambiente", value: "Libre de humo" },
  { icon: BedDouble, label: "Check-out", value: "12:00" }
];

export const galleryImages = [
  {
    src: "/images/hostal/exterior-01.jpg",
    alt: "Exterior patrimonial de My Father's House en Viña del Mar",
    label: "Exterior",
    tall: true
  },
  {
    src: "/images/hostal/piscina-01.jpg",
    alt: "Piscina al aire libre de temporada del hostal",
    label: "Piscina"
  },
  {
    src: "/images/hostal/habitacion-mar-01.jpg",
    alt: "Habitación económica con techo de madera en My Father's House",
    label: "Habitación"
  },
  {
    src: "/images/hostal/jardin-01.jpg",
    alt: "Jardín de la casa con áreas de descanso",
    label: "Jardín",
    tall: true
  },
  {
    src: "/images/hostal/terraza-01.jpg",
    alt: "Vista a la piscina y a Viña del Mar desde la casa",
    label: "Vista desde la casa"
  },
  {
    src: "/images/hostal/spa-sauna-01.jpg",
    alt: "Sauna e instalaciones recreativas del hostal",
    label: "Sauna"
  },
  {
    src: "/images/hostal/desayuno-01.jpg",
    alt: "Desayuno diario con vista a Viña del Mar",
    label: "Desayuno"
  },
  {
    src: "/images/hostal/recreacion-01.jpg",
    alt: "Piscina vista desde el interior de My Father's House",
    label: "Piscina y vista"
  },
  {
    src: "/images/hostal/exterior-02.jpg",
    alt: "Exterior soleado de My Father's House con piscina y jardín",
    label: "Exterior soleado"
  },
  {
    src: "/images/hostal/vista-mar-01.jpg",
    alt: "Vista al Pacífico y Viña del Mar desde My Father's House",
    label: "Vista al Pacífico"
  }
];

export const rooms = [
  {
    name: "Habitación Twin Estándar con Vista al Jardín",
    image: "/images/hostal/habitacion-jardin-01.jpg",
    alt: "Habitación Twin Estándar con Vista al Jardín",
    feature: "Vista al jardín",
    description: "Una base tranquila para descansar después de recorrer la Ciudad Jardín.",
    services: ["Wi-Fi", "TV cable/satélite", "Vista al jardín"]
  },
  {
    name: "Habitación Doble Estándar con Vista al Mar",
    image: "/images/hostal/habitacion-mar-01.jpg",
    alt: "Habitación Doble Estándar con Vista al Mar",
    feature: "Vista al mar",
    description: "Luz costera, calma y una atmósfera íntima para viajar en pareja.",
    services: ["Wi-Fi", "TV cable/satélite", "Vista al mar"]
  },
  {
    name: "Habitación Triple Estándar con Vista al Jardín",
    image: "/images/hostal/habitacion-jardin-01.jpg",
    alt: "Habitación Triple Estándar con Vista al Jardín",
    feature: "Para viajes compartidos",
    description: "Cómoda para familias o amigos que buscan cercanía y espacios verdes.",
    services: ["Wi-Fi", "TV cable/satélite", "Vista al jardín"]
  },
  {
    name: "Habitación Twin Superior",
    image: "/images/hostal/habitacion-economica-2.jpg",
    alt: "Habitación Twin Superior de My Father's House",
    feature: "Mayor amplitud",
    description: "Una opción luminosa para estadías pausadas cerca de Quinta Vergara.",
    services: ["Wi-Fi", "TV cable/satélite", "Descanso superior"]
  }
];

export const amenityGroups = [
  {
    title: "Descanso",
    items: [
      { icon: Waves, title: "Piscina al aire libre de temporada" },
      { icon: Bath, title: "Sauna" },
      { icon: Coffee, title: "Desayuno diario" }
    ]
  },
  {
    title: "Al aire libre",
    items: [
      { icon: Flower2, title: "Jardín" },
      { icon: Umbrella, title: "Zona de picnic" },
      { icon: Flame, title: "Asador" },
      { icon: Trees, title: "Terraza" }
    ]
  },
  {
    title: "Comodidad",
    items: [
      { icon: Wifi, title: "Wi-Fi gratis en zonas comunes" },
      { icon: Car, title: "Estacionamiento gratis" },
      { icon: PawPrint, title: "Pet friendly gratis" }
    ]
  },
  {
    title: "Movilidad",
    items: [
      { icon: Plane, title: "Traslado aeropuerto con costo adicional" },
      { icon: Ticket, title: "Venta de entradas" },
      { icon: ShowerHead, title: "Guarda-equipaje con costo adicional" }
    ]
  }
];

export const nearbyPlaces = [
  {
    icon: Landmark,
    name: "Quinta Vergara",
    detail: "Cultura, jardines y patrimonio a 10 minutos a pie.",
    meta: "También cerca de Parque Potrerillos"
  },
  {
    icon: Landmark,
    name: "Palacio Vergara",
    detail: "Arquitectura e historia vinculadas a la identidad local.",
    meta: "A 2.3 km"
  },
  {
    icon: Trees,
    name: "Jardín Botánico Nacional",
    detail: "Naturaleza y calma para una mañana lenta.",
    meta: "A 2.2 km"
  },
  {
    icon: Sailboat,
    name: "Costa de Viña",
    detail: "Mar, paseos y atardeceres cerca de la casa.",
    meta: "Cerca de la playa"
  }
];

export const usefulInfo = [
  {
    title: "Check-in",
    body: "La llegada se coordina entre 14:00 y 23:00. Como no hay recepción permanente, conviene contactar con anticipación."
  },
  {
    title: "Check-out",
    body: "La salida es hasta las 12:00, con tiempo suficiente para un desayuno tranquilo antes de partir."
  },
  {
    title: "Desayuno",
    body: "Se sirve diariamente entre 09:00 y 11:00."
  },
  {
    title: "Mascotas",
    body: "Se admiten mascotas sin costo adicional."
  },
  {
    title: "Pagos e impuestos",
    body: "El alojamiento acepta pagos en pesos chilenos. Puede aplicar IVA 19% al momento del check-in."
  },
  {
    title: "Ambiente",
    body: "La propiedad es libre de humo para cuidar la calma de los espacios comunes."
  }
];

export const contact = {
  whatsapp: "https://wa.me/56000000000",
  email: "reservas@myfathershouse.cl",
  maps: "https://maps.app.goo.gl/vekKHyXDhVRQuPQH9",
  mapEmbed:
    "https://www.google.com/maps?q=My%20Father%27s%20House%20Bed%20%26%20Breakfast%2C%20Vi%C3%B1a%20del%20Mar%2C%20Chile&output=embed"
};
