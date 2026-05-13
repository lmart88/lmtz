import { useEffect, useState } from 'react';
import ThemePicker from '../ui/ThemePicker';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 left-0 right-0 z-[100] px-24 py-6 flex items-center justify-between transition-all duration-300 lg:px-24 md:px-16 xs:px-8 ${
        scrolled ? 'backdrop-blur-[4px]' : 'backdrop-blur-[0px]'
      }` }
    >
      {/* Left: Logo */}
      <span className="font-['Lato'] font-bold text-[24px] leading-8 text-[var(--color-primary)] tracking-[0.05em]">
        LMTZ
      </span>

      

      {/* Right: Links + CTA */}
      {/* <div className="flex items-center gap-8">
        <a
          href="#about"
          className="font-['Lato'] font-normal text-[18px] leading-6 text-[var(--color-primary)] no-underline transition-colors duration-200 hover:text-[var(--color-accent)]"
        >
          About
        </a>
        <a
          href="#Process"
          rel="noopener noreferrer"
          className="font-['Lato'] font-normal text-[18px] leading-6 text-[var(--color-primary)] no-underline transition-colors duration-200 hover:text-[var(--color-accent)]"
        >
          Experience
        </a>
        <a
          href="#resume"
          className="inline-flex items-center justify-center h-10 px-6 py-3 rounded-[32px] border-2 border-[var(--color-primary)] font-['Lato'] font-bold text-[16px] leading-6 text-[var(--color-primary)] no-underline whitespace-nowrap transition-all duration-200 hover:bg-[var(--color-primary)] hover:text-[var(--color-background)]"
        >
          Resume
        </a>
      </div> */}
      
      <div className="flex items-center gap-6">
        <ThemePicker />
      </div>
    </nav>
  );
}
