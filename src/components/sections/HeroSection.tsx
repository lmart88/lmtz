import { useTheme } from '../../context/ThemeContext';
import { motion } from 'framer-motion';
import { ChevronIcon } from '../ui/ChevronIcon';
import GridWave from '../ui/GridWave';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] as const },
});

export function HeroSection() {
  const gridWaveColors = (useTheme() as any).gridWaveColors;

  return (
    <section className="relative flex flex-col justify-center py-[100px] sm:py-[64px] xs:py-[48px] lg:px-24 md:px-16 xs:px-8">
      <GridWave themeColors={gridWaveColors} />

      {/* Content */}
      <div className="relative z-10 max-w-[900px] flex flex-col gap-2">
        {/* Intro block */}
        <motion.div
          {...fadeUp(0.1)}
          className="flex xs:flex-col md:flex-row items-start gap-6"
        >
          {/* Profile photo */}
          <div className="w-24 h-24 rounded-[72px] overflow-hidden flex-shrink-0 relative">
            <img
              src="/assets/profile.png"
              alt="Luis Martinez"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col gap-8 flex-1">
            {/* Top section */}
            <div className="flex flex-col">
              {/* Name and title with divider */}
              <div className="flex xs:flex-col sm:flex-row sm:items-center gap-2 ">
                <span className="font-['Lato'] font-normal text-[20px] leading-[24px] text-[var(--color-secondary)] whitespace-nowrap">
                  Luis (<em className="italic">loo-uhs</em>) Martinez /
                </span>
                <span className="font-['Lato'] font-normal text-[20px] leading-[24px] text-[var(--color-secondary)] whitespace-nowrap">
                  UX &amp; Product Design
                </span>
                <div className="h-px flex-1 rounded-[3px] bg-[var(--color-secondary)]" />
              </div>

              {/* Heading */}
              <div className="flex flex-col gap-1">
                <h1 className="font-['Playfair_Display'] font-bold italic lg:text-[64px] lg:leading-[88px] md:text-[48px] md:leading-[64px] sm:text-[40px] sm:leading-[48px] xs:text-[48px] xs:h-28 xs:leading-[48px] sm:h-auto sm:leading-auto mb-[-16px] gradient-text duration-800 ease-in-out bg-clip-text text-transparent">
                  Designing experiences
                </h1>
                <h1 className="font-['Playfair_Display'] font-bold italic lg:text-[64px] md:text-[48px] sm:text-[40px] xs:text-[32px] leading-[56px] mb-2 text-primary">
                  that drive results
                </h1>
                <p className="font-['Lato'] font-normal text-[20px] leading-[24px] text-primary max-w-[605px] m-0">
                  Currently, I am designing an AI-driven early warning system for seizure prediction and emergency response.
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex sm:flex-row xs:flex-col gap-4 items-start">
              {/* See My Work */}
              <a
                href="#featured-work"
                className="gradient-bg inline-flex items-center justify-center gap-2 h-12 px-6 py-3 rounded-[32px] font-['Lato'] font-bold text-[18px] leading-[24px] text-[#002d45] no-underline whitespace-nowrap transition-all duration-600 hover:brightness-110"
              >
                Featured Work
                <ChevronIcon strokeColor="#002d45" />
              </a>

              {/* LinkedIn */}
              <a
                href="mailto:hello@lmtz.me"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 rounded-[32px] border-2 border-primary font-['Lato'] font-bold text-[18px] leading-[24px] text-primary no-underline whitespace-nowrap transition-all duration-200 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                Contact Me
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
