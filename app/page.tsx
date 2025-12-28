import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import FeaturedExperiences from '@/components/sections/FeaturedExperiences';
import AmenitiesSection from '@/components/sections/AmenitiesSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import LocationSection from '@/components/sections/LocationSection';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <AboutSection />
      <FeaturedExperiences />
      <AmenitiesSection />
      <TestimonialsSection />
      <LocationSection />
      <Footer />
    </main>
  );
}