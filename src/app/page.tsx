import { BookingSection } from "@/components/home/BookingSection";
import { GalleryExpandSection } from "@/components/home/GalleryExpandSection";
import { HeroSection } from "@/components/home/HeroSection";
import { LocationSection } from "@/components/home/LocationSection";
import { OffersSection } from "@/components/home/OffersSection";
import { ServicesStackSection } from "@/components/home/ServicesStackSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesStackSection />
      <OffersSection />
      <GalleryExpandSection />
      <BookingSection />
      <LocationSection />
    </>
  );
}
