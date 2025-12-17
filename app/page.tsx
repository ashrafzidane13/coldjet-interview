import { Applications } from "../components/applications";
import { ContactSection } from "../components/contact-section";
import { CountdownOffer } from "../components/countdown-offer";
import { Footer } from "../components/footer";
import { Header } from "../components/header";
import { Hero } from "../components/hero";
import { ScrollToTop } from "../components/scroll-to-top";
import { ScrollToTopOnMount } from "../components/scroll-to-top-on-mount";
import { Specifications } from "../components/specifications";
import { Sustainability } from "../components/sustainability";
import { Testimonial } from "../components/testimonial";
import { VideoSection } from "../components/video-section";

export default function Home() {
  return (
    <>
      <div className="min-h-screen bg-white text-gray-900">
        <Header />
        <main className="mx-auto max-w-6xl px-6 pb-20 pt-20 md:pt-24">
          <Hero />
          <VideoSection />
          <CountdownOffer />
          <Applications />
          <Sustainability />
          <Specifications />
          <Testimonial />
          <ContactSection />
        </main>
        <Footer />
      </div>
      <ScrollToTop />
      <ScrollToTopOnMount />
    </>
  );
}
