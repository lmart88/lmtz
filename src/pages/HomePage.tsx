import { useState } from 'react';

import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/sections/HeroSection';
import { FeaturedWorkSection } from '../components/sections/FeaturedWorkSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { FreelanceSection } from '../components/sections/FreelanceSection';
import GridWave from '../components/ui/GridWave';
import { useTheme } from '../context/ThemeContext';

export function HomePage() {
  const { gridWaveColors } = useTheme();
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <>
      <Navbar />
      <GridWave 
        themeColors={gridWaveColors} 
        isPlaying={isPlaying}
      />
      <main>
        <HeroSection />
        <FeaturedWorkSection />
        <ExperienceSection />
        <FreelanceSection />
      </main>
      <Footer 
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
      />
    </>
  );
}