import { motion } from 'framer-motion';
import { ChevronIcon } from '../ui/ChevronIcon';
import { allElseTimingDelay } from '../../data/animate';

const heroTextAnimation = {
  initial: { opacity: 0, y: 130 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay: .5, ease: [0.25, 0.1, 0.25, 1] as const }
};


export function HeroSection() {
  return (
    <section id="Top" className="relative flex flex-col justify-center py-[100px] sm:py-[64px] xs:py-[48px] lg:px-24 md:px-16 xs:px-8">
      
      {/* Content */}
      <div className="relative z-10 max-w-[900px] flex flex-col gap-2">
        {/* Intro block */}
   
        <div className="flex xs:flex-col md:flex-row items-start gap-6">
          {/* Profile photo */}
          <motion.div 
            {...allElseTimingDelay}
          >
          <div className="w-24 h-24 rounded-[72px] overflow-hidden flex-shrink-0 relative">
            <img
              src="/assets/profile.png"
              alt="Luis Martinez"
            />
          </div>
          </motion.div>

          {/* Content */}
          <div className="flex flex-col gap-8 flex-1">
            {/* Top section */}
            <div className="flex flex-col">
              
              {/* Name and title with divider */}
              <div className="w-full overflow-clip">
                <motion.div 
                  initial={heroTextAnimation.initial}
                  animate={heroTextAnimation.animate}
                  transition={{ ...heroTextAnimation.transition, delay: 0.5 }}
                  className="flex xs:flex-col md:flex-row md:items-center gap-2"
                >
                  <span className="font-['Lato'] font-normal text-xl leading-[24px] text-[var(--color-secondary)] whitespace-nowrap">
                    Luis (<em className="italic">loo-uhs</em>) Martinez /
                  </span>
                  <span className="font-['Lato'] font-normal text-xl leading-[24px] text-[var(--color-secondary)] whitespace-nowrap">
                    UX &amp; Product Design
                  </span>
                  <div className="h-px flex-1 rounded-[3px] bg-[var(--color-border)]" />
                </motion.div>
              </div>

              {/* Heading */}
              <div className="w-full overflow-clip lg:-mb-4 md:-mb-4 sm:-mb-2 xs:-mb-2">
                <motion.div 
                  initial={heroTextAnimation.initial}
                  animate={heroTextAnimation.animate}
                  transition={{ ...heroTextAnimation.transition, delay: 0.75 }}
                  className="flex flex-col gap-1"
                >
                  <h1 className="gradient-text font-['Playfair_Display'] font-bold italic lg:text-6xl lg:leading-[88px] md:text-5xl md:leading-[64px] sm:text-5xl sm:leading-[48px] xs:text-5xl xs:leading-[48px] sm:h-auto sm:leading-auto">
                    Designing experiences
                  </h1>
                </motion.div>
                </div>
                <div className="w-full overflow-clip">
                  <motion.div 
                    initial={heroTextAnimation.initial}
                    animate={heroTextAnimation.animate}
                    transition={{ ...heroTextAnimation.transition, delay: 1 }}
                    className="flex flex-col gap-1"
                  >
                    <h1 className="text-primary font-['Playfair_Display'] font-bold italic lg:text-6xl lg:leading-[88px] md:text-5xl sm:text-4xl xs:text-3xl leading-[56px] mb-2 ">
                      that drive results
                    </h1>
                  </motion.div>
                </div>
                <motion.div {...allElseTimingDelay}>
                  <p className="font-['Lato'] font-normal text-xl leading-[24px] text-primary max-w-[605px] m-0">
                    Currently, I am designing an AI-driven early warning system for seizure prediction and emergency response.
                  </p>
                </motion.div>
              </div>
            

            {/* CTAs */}
            <motion.div {...allElseTimingDelay}> 
              <div className="flex sm:flex-row xs:flex-col gap-4 items-start">
                {/* See My Work */}
                <a
                  href="#FeaturedWork"
                  className="gradient-bg inline-flex items-center justify-center gap-2 h-12 px-6 py-3 rounded-[32px] font-['Lato'] font-bold text-lg leading-[24px] text-[#000d25] no-underline whitespace-nowrap transition-all duration-600 hover:brightness-110"
                >
                  Featured Work
                  <ChevronIcon strokeColor="#000d25" />
                </a>

                {/* Experience */}
                <a
                  href="#Experience"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-[32px] border-2 border-primary font-['Lato'] font-bold text-lg leading-[24px] text-primary no-underline whitespace-nowrap transition-all duration-200 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  Experience
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
