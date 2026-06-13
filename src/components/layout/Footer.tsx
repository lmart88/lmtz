// Footer.tsx
import { type MouseEvent } from "react";
import { ScrollReveal } from "../animations/ScrollReveal";
import { MailIcon } from '../icons/MailIcon';
import { LinkedInIcon } from '../icons/LinkedInIcon';
import { GreenDotIcon } from '../icons/GreenDotIcon';
import { PlayIcon } from '../icons/PlayIcon';
import { TexasIcon } from "../icons/TexasIcon";

export function Footer({ isPlaying, setIsPlaying }: { isPlaying: boolean; setIsPlaying: (playing: boolean) => void }) {
  const handlePlayClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const newState = !isPlaying;
    // Dispatch a user-gesture event so audio playback is initiated in the same call stack
    try {
      window.dispatchEvent(new CustomEvent('lmtz-toggle-play', { detail: { playing: newState } }));
    } catch (err) {
      // fallback: just update state
    }
    setIsPlaying(newState);
  };

  return (
    <footer id="Footer" className="w-full z-10 relative lg:px-24 md:px-16 xs:px-8 pt-14 pb-1 backdrop-blur-[1px]">
      <div className="mx-auto flex flex-col gap-8">
        {/* Title + line + status */}
        <ScrollReveal>
          <div className="flex flex-col gap-2 pb-6 border-b border-[var(--color-border)]">
            <div className="flex gap-4 w-full items-center pb-4">
              <h2 className="font-['Playfair_Display'] font-bold text-4xl leading-[48px] text-[var(--color-primary)] m-0 whitespace-nowrap">
                Let&rsquo;s Connect
              </h2>
              <div className="h-px flex-1 bg-[var(--color-border)] rounded-[3px]" />
            </div>
            <div className="flex flex-col md:flex-row justify-between gap-8">
              <div className="flex items-center gap-6">
                <a
                  href="mailto:hello@lmtz.me"
                  className="flex items-center gap-2 no-underline text-secondary hover:text-[var(--color-accent)] transition-colors duration-300 ease-in-out"
                >
                  <MailIcon className="w-6 h-6" />
                  <span className="font-['Lato'] text-lg leading-6 ">Email</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/luisjmartinez/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 no-underline text-secondary hover:text-[var(--color-accent)] transition-colors duration-300 ease-in-out"
                >
                  <LinkedInIcon className="w-6 h-6 transition-colors duration-300 ease-in-out" />
                  <span className="font-['Lato'] text-lg leading-6">Linked</span>
                </a>
                
               {/* Play/Pause Button */}
                <button
                  type="button"
                  onClick={handlePlayClick}
                  aria-pressed={isPlaying}
                  className={`opacity-0 flex items-center gap-2 no-underline ${isPlaying ? 'text-[var(--color-accent)]' : 'text-secondary '} transition-colors duration-300 ease-in-out bg-transparent border-0 cursor-pointer p-0`}
                  >
                  <PlayIcon className="w-6 h-6 transition-colors duration-300 ease-in-out" />
                  <span className="font-['Lato'] text-lg leading-6">{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
              </div>
              <p className="flex flex-row items-center gap-2 font-['Lato'] text-lg leading-6 text-secondary m-0">
                <GreenDotIcon className="w-2 h-2 text-[#4BFF9F] animate-pulse" />
                Open to opportunities
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
      {/* Bottom bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 py-4">
        <span className="font-['Lato',sans-serif] font-normal text-base leading-6 text-[var(--color-secondary)] whitespace-nowrap">
          LMTZ © 2026
        </span>
        <span className="font-['Lato',sans-serif] font-bold text-lg leading-6 text-[var(--color-primary)] whitespace-nowrap">
          Thank You
        </span>
        <div className="flex items-center gap-1">
          <span className="font-['Lato',sans-serif] font-normal text-base leading-6 text-[var(--color-secondary)] whitespace-nowrap">
            Dallas, TX
          </span>
          <TexasIcon />
        </div>
      </div>
    </footer>
  );
}