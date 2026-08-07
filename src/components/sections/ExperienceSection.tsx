import { ScrollReveal } from '../animations/ScrollReveal';
import { JCPenneyLogo } from '../logos/JCPenneyLogo';
import { NecLogo } from '../logos/NecLogo';
import { CoxAutomotiveLogo } from '../logos/CoxAutomotiveLogo';
import { SantanderLogo } from '../logos/SantanderLogo';
import { KioskLogo } from '../logos/KioskLogo';

const profilePhoto = "https://www.figma.com/api/mcp/asset/f1d793f8-92b1-4aca-9f39-e1bd26269f90";
const playIcon = "https://www.figma.com/api/mcp/asset/fc2734b7-37cf-4281-bdfc-8df7d8400c24";
const aiIcon = "https://www.figma.com/api/mcp/asset/7c10417d-def0-4002-ab79-17c188a97c47";
const linkIcon = "https://www.figma.com/api/mcp/asset/92484a3d-f16a-4b7b-a68a-8b691a6ce52c";
const codeIcon = "https://www.figma.com/api/mcp/asset/59434ffb-0b64-4edd-a214-0a01eee20d4c";

export function ExperienceSection() {
  return (
    <section
      id="Experience"
      className="lg:px-24 md:px-16 xs:px-8 pt-[120px] pb-[128px] relative z-10"
    >
      <div className="mx-auto flex flex-col gap-8">
        {/* Section Title */}
        <ScrollReveal>
          <div className="flex gap-2 items-center justify-center">
            <div className="flex flex-col gap-2 items-start flex-1">
              <h2 className="font-['Playfair_Display'] font-bold text-5xl leading-[48px] text-[var(--color-primary)] m-0">
                Experience
              </h2>
              <p className="font-['Lato'] text-xl leading-6 text-[var(--color-secondary)] m-0">
                Design leader with a knack for solving complex problems.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Cards Container */}
        <div className="flex flex-col gap-6">
          {/* First Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* About Card */}
            <div className="lg:col-span-2 bg-[var(--color-container)]/80 border border-[var(--color-border)] rounded-[24px] p-8 flex gap-6 items-start">
              <div className="w-[232px] h-[232px] rounded-lg flex-shrink-0 border border-[var(--color-border)] overflow-hidden">
                <img
                  src={profilePhoto}
                  alt="Luis Martinez"
                  className="w-full h-full object-fill rounded-lg"
                />
              </div>
              <div className="flex flex-col gap-4 flex-1">
                <p className="font-['Lato'] font-bold text-2xl leading-8 text-[var(--color-primary)] m-0">
                  Luis (loo-uhs) Martinez
                </p>
                <p className="font-['Lato'] text-lg leading-6 text-[var(--color-secondary)] m-0">
                  While working in my BA in IT, I fell in love with the process of bringing ideas to life with design and code. A decade later, I've lead end-to-end enterprise initiatives and have been an invited professor at the University of Texas at Dallas.
                </p>
                <p className="font-['Lato'] text-lg leading-6 text-[var(--color-secondary)] m-0">
                  Strategy / Design / Facilitator
                </p>
              </div>
            </div>

            {/* Workout Playlist Card */}
            <div className="bg-[var(--color-container)]/80 border border-[var(--color-border)] rounded-[24px] p-8 flex flex-col gap-4">
              <p className="font-['Lato'] font-bold text-2xl leading-8 text-[var(--color-primary)] m-0">
                Workout Playlist
              </p>
              <div className="bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg p-4 text-sm text-[var(--color-secondary)] font-mono leading-6">
                <div className="flex justify-between mb-2">
                  <span>Track Name - Artist</span>
                  <span>03:04</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Track Name - Artist</span>
                  <span>03:04</span>
                </div>
                <div className="flex justify-between">
                  <span>Track Name - Artist</span>
                  <span>03:04</span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex gap-2 items-center">
                  <div className="w-8 h-8 rounded overflow-hidden flex-shrink-0">
                    <img src={playIcon} alt="play" className="w-full h-full" />
                  </div>
                  <div className="h-px flex-1 bg-[var(--color-border)]"></div>
                </div>
                <div className="flex justify-between items-center gap-2">
                  <p className="font-['Lato'] text-lg text-[var(--color-primary)] m-0">
                    Track Name
                  </p>
                  <p className="font-['Lato'] text-base text-[var(--color-secondary)] m-0">
                    00:00 / 00:05
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Second Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Human-centered AI Card */}
            <div className="lg:col-span-1 bg-[var(--color-container)]/80 border border-[var(--color-border)] rounded-[24px] p-8 flex flex-col gap-4 justify-between">
              <div>
                <div className="flex gap-3 items-start mb-4">
                  <p className="font-['Lato'] font-bold text-2xl leading-8 text-[var(--color-primary)] m-0">
                    Human-centered AI
                  </p>
                  <div className="w-10 h-10 rounded overflow-hidden flex-shrink-0">
                    <img src={aiIcon} alt="AI" className="w-full h-full" />
                  </div>
                </div>
                <p className="font-['Lato'] text-lg leading-6 text-[var(--color-secondary)] m-0">
                  See how I use AI to automate grunt work that frees up more time for developing the creative intuition that machines can't replicate.
                </p>
              </div>
              <button className="border-2 border-[var(--color-primary)] rounded-full px-4 py-2 font-['Lato'] font-bold text-lg text-[var(--color-primary)] hover:bg-[var(--color-primary)]/10 transition-colors">
                Read More
              </button>
            </div>

            {/* Writing Card */}
            <div className="lg:col-span-1 bg-[var(--color-container)]/80 border border-[var(--color-border)] rounded-[24px] p-8 flex flex-col gap-4">
              <p className="font-['Lato'] font-bold text-2xl leading-8 text-[var(--color-primary)] m-0">
                Writing
              </p>
              <div className="space-y-3">
                <div>
                  <div className="flex gap-2 items-center mb-1">
                    <p className="font-['Lato'] text-lg text-[var(--color-primary)] m-0">
                      Stop the Research Bottleck
                    </p>
                    <div className="w-4 h-4 flex-shrink-0">
                      <img src={linkIcon} alt="link" className="w-full h-full" />
                    </div>
                  </div>
                  <p className="font-['Lato'] text-base text-[var(--color-secondary)] m-0">
                    How to plan research
                  </p>
                </div>
                <div>
                  <div className="flex gap-2 items-center mb-1">
                    <p className="font-['Lato'] text-lg text-[var(--color-primary)] m-0">
                      Avoiding the UX Entropy
                    </p>
                    <div className="w-4 h-4 flex-shrink-0">
                      <img src={linkIcon} alt="link" className="w-full h-full" />
                    </div>
                  </div>
                  <p className="font-['Lato'] text-base text-[var(--color-secondary)] m-0">
                    How to plan research
                  </p>
                </div>
                <div>
                  <div className="flex gap-2 items-center mb-1">
                    <p className="font-['Lato'] text-lg text-[var(--color-primary)] m-0">
                      Start with the Human Experience
                    </p>
                    <div className="w-4 h-4 flex-shrink-0">
                      <img src={linkIcon} alt="link" className="w-full h-full" />
                    </div>
                  </div>
                  <p className="font-['Lato'] text-base text-[var(--color-secondary)] m-0">
                    How to plan research
                  </p>
                </div>
              </div>
            </div>

            {/* I Code Card */}
            <div className="lg:col-span-1 bg-[var(--color-container)]/80 border border-[var(--color-border)] rounded-[24px] p-8 flex flex-col gap-4">
              <div className="bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg p-4 text-sm text-[var(--color-secondary)] font-mono leading-6 flex-1">
                <p className="m-0">pmp run start</p>
                <p className="m-0">running build...</p>
                <p className="m-0">0 errors found...</p>
                <p className="m-0">running on <span className="text-cyan-400">https://lmtz.me</span></p>
                <p className="m-0">git push origin</p>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-6 h-6 flex-shrink-0">
                  <img src={codeIcon} alt="code" className="w-full h-full" />
                </div>
                <div>
                  <p className="font-['Lato'] font-bold text-2xl leading-8 text-[var(--color-primary)] m-0">
                    I Code
                  </p>
                  <p className="font-['Lato'] text-lg text-[var(--color-secondary)] m-0">
                    4 years as a full-stack developer.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Companies Logo Section - spanning all remaining space */}
            <div className="lg:col-span-1 flex flex-col gap-4 items-center justify-center">
              <p className="font-['Lato'] font-bold text-lg text-[var(--color-secondary)] m-0 text-center">
                I've Worked With
              </p>
              <div className="flex gap-4 items-center justify-center flex-wrap">
                <div className="h-8">
                  <JCPenneyLogo className="h-full text-[var(--color-primary)]" />
                </div>
                <div className="h-8">
                  <NecLogo className="h-full text-[var(--color-primary)]" />
                </div>
                <div className="h-8">
                  <CoxAutomotiveLogo className="h-full text-[var(--color-primary)]" />
                </div>
                <div className="h-8">
                  <SantanderLogo className="h-full text-[var(--color-primary)]" />
                </div>
                <div className="h-8">
                  <KioskLogo className="h-full text-[var(--color-primary)]" />
                </div>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
}
