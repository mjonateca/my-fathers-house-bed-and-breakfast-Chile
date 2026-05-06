import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair"
});

export const metadata: Metadata = {
  title: "My Father's House | Bed & Breakfast en Viña del Mar",
  description:
    "Hostal Bed & Breakfast en Viña del Mar con piscina, desayuno, jardín, sauna, estacionamiento gratis y habitaciones con vista al jardín o al mar.",
  openGraph: {
    title: "My Father's House | Bed & Breakfast en Viña del Mar",
    description:
      "Hostal Bed & Breakfast en Viña del Mar con piscina, desayuno, jardín, sauna, estacionamiento gratis y habitaciones con vista al jardín o al mar.",
    type: "website",
    locale: "es_CL",
    images: [
      {
        url: "/images/hostal/exterior-01.jpg",
        width: 1200,
        height: 630,
        alt: "Exterior de My Father's House en Viña del Mar"
      }
    ]
  },
  metadataBase: new URL("https://my-fathers-house.example.com")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
