import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { FeaturedCollections } from "@/components/sections/featured-collections";
import { BestSellers } from "@/components/sections/best-sellers";
import { Occasions } from "@/components/sections/occasions";
import { About } from "@/components/sections/about";
import { Testimonials } from "@/components/sections/testimonials";
import { CTASection } from "@/components/sections/cta-section";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <FeaturedCollections />
        <BestSellers />
        <Occasions />
        <About />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
