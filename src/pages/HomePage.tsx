import { useState } from 'react';
import { motion } from 'framer-motion';

import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/sections/HeroSection';
import { FeaturedWorkSection } from '../components/sections/FeaturedWorkSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { FreelanceSection } from '../components/sections/FreelanceSection';
import GridWave from '../components/ui/GridWave';
import { useTheme } from '../context/ThemeContext';
import { allElseTimingDelay } from '../data/animate';

export function HomePage() {
  const { gridWaveColors } = useTheme();
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <>
     <motion.div {...allElseTimingDelay}>
      <Navbar />
     </motion.div>
     <motion.div {...allElseTimingDelay}>
        <GridWave 
          themeColors={gridWaveColors} 
          isPlaying={isPlaying}
        />
      </motion.div>
      
      <main>
        <HeroSection />
      <motion.div {...allElseTimingDelay}>
        <FeaturedWorkSection />
        <ExperienceSection />
        <FreelanceSection />
      </motion.div>
      </main>
      <motion.div {...allElseTimingDelay}>
        <Footer 
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          />
      </motion.div>
    </>
  );
}