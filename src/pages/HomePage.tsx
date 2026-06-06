import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/sections/HeroSection';
import { FeaturedWorkSection } from '../components/sections/FeaturedWorkSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';

export function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedWorkSection />
        <ExperienceSection />
      </main>
      <Footer />
    </>
  );
}
