import { ScrollReveal } from '../animations/ScrollReveal';
import { ChessIcon } from '../icons/ChessIcon';
import { TestTubeIcon } from '../icons/TestTubeIcon';
import { HierarchyIcon } from '../icons/HierarchyIcon';

// Company logos (SVG files in assets folder)
import imgJcpenney from '../../assets/jcpenney-logo.svg?url';
import imgNec from '../../assets/nec-logo.svg?url';
import imgCoxAutomotive from '../../assets/cox-automotive-logo.svg?url';
import imgSantander from '../../assets/santander-logo.svg?url';
import imgKiosk from '../../assets/ziosk-logo.svg?url';

// Image assets
import imgPhoto from '../../assets/hero.png';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="lg:px-24 md:px-16 xs:px-8 pt-14 pb-16 relative z-10"
    >
      <div className="mx-auto flex flex-col gap-8">
        <ScrollReveal>
          <div className="flex gap-2 items-center justify-center">
            <div className="flex flex-col gap-2 items-center justify-center flex-1">
              <h2 className="font-['Playfair_Display'] font-bold text-[40px] leading-[48px] text-[var(--color-primary)] m-0 w-full">
                Experience
              </h2>
              <p className="font-['Lato'] text-[20px] leading-6 text-[var(--color-secondary)] m-0 w-full">
                About me and how I work — simple, transparent, and built around your needs.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="bg-[rgba(23,30,33,0.5)] border border-[var(--color-border)] rounded-[24px] p-8 flex flex-col gap-6">
            {/* About Section */}
            <div className="flex gap-6 items-start pb-4 flex-col md:flex-row">
              <div className="flex flex-col gap-2 flex-1">
                <p className="font-['Playfair_Display'] font-bold text-[32px] leading-10 text-[var(--color-primary)] m-0">
                  <span>Luis (</span>
                  <span className="italic">loo-uhs</span>
                  <span>) Martinez</span>
                </p>
                <p className="font-['Lato'] text-[18px] leading-6 text-[var(--color-secondary)] m-0">
                  Over the past 10 years I've led end-to-end web and mobile design that unlocked millions in operational savings at Cox Automotive, helped clients secure funding for new AI solutions, and increased e-commerce conversion at JCPenney. I've taught UX Designer at UT Dallas, mentored design teams, and use generative AI to prototype faster. I help businesses of all sizes turn complex problems into simple, usable digital products.
                </p>
              </div>
              <div className="w-[116px] h-[116px] rounded-[72px] flex-shrink-0">
                <img
                  alt="Luis Martinez"
                  src={imgPhoto}
                  className="w-full h-full object-cover rounded-[72px]"
                />
              </div>
            </div>

            {/* Super Powers Section */}
            <div className="flex flex-col gap-4">
              <div className="flex gap-2 items-center">
                <p className="font-['Lato'] font-bold text-[24px] leading-8 text-[var(--color-primary)] m-0 whitespace-nowrap">
                  Super Powers
                </p>
                <div className="h-px flex-1 rounded-[3px] bg-[var(--color-border)]"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Design Strategist */}
                <div className="flex flex-col gap-4">
                  <div className="w-16 h-16">
                    <ChessIcon className="w-full h-full text-[var(--color-accent)]" />
                  </div>
                  <div>
                    <p className="font-['Lato'] font-bold text-[20px] leading-6 text-[var(--color-primary)] m-0">
                      Design Strategist
                    </p>
                    <p className="font-['Lato'] text-[18px] leading-6 text-[var(--color-secondary)] m-0">
                      Once the goal is understood, I create a design strategy intentional phases that tie back to the core core user problem to solve.
                    </p>
                  </div>
                </div>

                {/* Just Enough Research */}
                <div className="flex flex-col gap-4">
                  <div className="w-16 h-16">
                    <TestTubeIcon className="w-full h-full text-[var(--color-accent)]" />
                  </div>
                  <div>
                    <p className="font-['Lato'] font-bold text-[20px] leading-6 text-[var(--color-primary)] m-0">
                      Just Enough Research
                    </p>
                    <p className="font-['Lato'] text-[18px] leading-6 text-[var(--color-secondary)] m-0">
                      I run lightweight, targeted studies that answer the critical questions to get us clarity and avoid costly assumptions.
                    </p>
                  </div>
                </div>

                {/* Facilitate Collaboration */}
                <div className="flex flex-col gap-4">
                  <div className="w-16 h-16">
                    <HierarchyIcon className="w-full h-full text-[var(--color-accent)]" />
                  </div>
                  <div>
                    <p className="font-['Lato'] font-bold text-[20px] leading-6 text-[var(--color-primary)] m-0">
                      Facilitate Collaboration
                    </p>
                    <p className="font-['Lato'] text-[18px] leading-6 text-[var(--color-secondary)] m-0">
                      I bring diverse perspectives along for the ride to make key decisions that create team ownership of the work.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* I've Worked With Section */}
            <div className="flex flex-col gap-4 pt-2">
              <div className="flex gap-2 items-center">
                <p className="font-['Lato'] font-bold text-[24px] leading-8 text-[var(--color-primary)] m-0 whitespace-nowrap">
                  I've Worked With
                </p>
                <div className="h-px flex-1 rounded-[3px] bg-[var(--color-border)]"></div>
              </div>
              <div className="flex gap-8 items-center py-4 overflow-x-auto">
                <img alt="JCPenney" src={imgJcpenney} className="h-7 object-contain" />
                <img alt="NEC" src={imgNec} className="h-7 object-contain" />
                <img alt="Cox Automotive" src={imgCoxAutomotive} className="h-7 object-contain" />
                <img alt="Santander" src={imgSantander} className="h-7 object-contain" />
                <img alt="Kiosk" src={imgKiosk} className="h-7 object-contain" />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
