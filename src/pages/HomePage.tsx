import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/sections/HeroSection';
import { FeaturedWorkSection } from '../components/sections/FeaturedWorkSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';
// import { FreelanceSection } from '../components/sections/FreelanceSection';
import GridWave from '../components/ui/GridWave';
import { useTheme } from '../context/ThemeContext';

export function HomePage() {
  const gridWaveColors = (useTheme() as any).gridWaveColors;
  return (
    <>
      <Navbar />
      <GridWave themeColors={gridWaveColors} />
      <main>
        <HeroSection />
        <FeaturedWorkSection />
        <ExperienceSection />
        {/* <FreelanceSection /> */}
      </main>
      <Footer />
    </>
  );
}
