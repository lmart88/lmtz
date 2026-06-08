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
      className={`sticky top-0 left-0 right-0 z-[100] px-24 py-6 lg:px-24 md:px-16 xs:px-8 flex items-center justify-between transition-all duration-300 ${
        scrolled ? 'backdrop-blur-[14px]' : 'backdrop-blur-[4px]'
      }` }
    >
      {/* Left: Logo */}
      <a
        href="#Top"
        onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        className="font-['Lato'] font-bold text-2xl leading-8 text-[var(--color-primary)] tracking-[0.05em]"
      >
        LMTZ
      </a>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-8">
          <a
            href="#FeaturedWork"
            className="font-['Lato'] font-normal text-lg leading-6 text-[var(--color-primary)] no-underline transition-colors duration-200 hover:text-[var(--color-accent)]"
          >
            Work
          </a>
          <a
            href="#Experience"
            className="font-['Lato'] font-normal text-lg leading-6 text-[var(--color-primary)] no-underline transition-colors duration-200 hover:text-[var(--color-accent)]"
          >
            Experience
          </a>
          <a
            href="#Freelance"
            rel="noopener noreferrer"
            className="font-['Lato'] font-normal text-lg leading-6 text-[var(--color-primary)] no-underline transition-colors duration-200 hover:text-[var(--color-accent)]"
          >
            Freelance
          </a>
          <a
            href="#Footer"
            className="gradient-bg self-end inline-flex items-center justify-center px-4 py-2 rounded-[32px] font-['Lato'] font-bold text-base leading-6 text-[#000d25] no-underline whitespace-nowrap transition-all duration-200 hover:brightness-110 flex-shrink-0"
          >
            Contact Me
          </a>
        </div>
        <ThemePicker />
      </div>
    </nav>
  );
}
