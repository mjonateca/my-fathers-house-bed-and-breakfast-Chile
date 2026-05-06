import { AboutHouse } from "@/components/about-house";
import { Amenities } from "@/components/amenities";
import { FinalCTA } from "@/components/final-cta";
import { FloatingWhatsapp } from "@/components/floating-whatsapp";
import { Footer } from "@/components/footer";
import { Gallery } from "@/components/gallery";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Location } from "@/components/location";
import { QuickFacts } from "@/components/quick-facts";
import { Rooms } from "@/components/rooms";
import { UsefulInfo } from "@/components/useful-info";
import { VinaStory } from "@/components/vina-story";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <QuickFacts />
        <AboutHouse />
        <Gallery />
        <Rooms />
        <Amenities />
        <VinaStory />
        <Location />
        <UsefulInfo />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsapp />
    </>
  );
}
