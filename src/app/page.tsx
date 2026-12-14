import { BookingSection } from "@/components/home/BookingSection";
import { FaqSection } from "@/components/home/FaqSection";
import { GalleryExpandSection } from "@/components/home/GalleryExpandSection";
import { GiftEventsSection } from "@/components/home/GiftEventsSection";
import { HeroSection } from "@/components/home/HeroSection";
import { LocationSection } from "@/components/home/LocationSection";
import { OffersSection } from "@/components/home/OffersSection";
import { ScrollMomentSection } from "@/components/home/ScrollMomentSection";
import { ServicesMarquee } from "@/components/home/ServicesMarquee";
import { ServicesStackSection } from "@/components/home/ServicesStackSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { HOME_FAQ } from "@/data/faq";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQ.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HeroSection />
      <ServicesStackSection />
      <ServicesMarquee />
      <OffersSection />
      <ScrollMomentSection />
      <GalleryExpandSection />
      <TestimonialsSection />
      <GiftEventsSection />
      <BookingSection />
      <FaqSection />
      <LocationSection />
    </>
  );
}
