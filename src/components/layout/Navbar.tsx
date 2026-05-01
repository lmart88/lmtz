import { useEffect, useState } from 'react';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`relative top-0 left-0 right-0 z-[100] px-24 py-10 flex items-center justify-between transition-all duration-300 lg:px-24 md:px-16 xs:px-8 ${
        scrolled ? 'bg-[rgba(13,18,20,0.9)] backdrop-blur-[8px]' : 'bg-transparent'
      }`}
    >
      {/* Left: Logo */}
      <span className="font-['Lato'] font-bold text-[24px] leading-8 text-[#e4e9eb] tracking-[0.05em]">
        LMTZ
      </span>

      {/* Right: Links + CTA */}
      {/* <div className="flex items-center gap-8">
        <a
          href="#about"
          className="font-['Lato'] font-normal text-[18px] leading-6 text-[#e4e9eb] no-underline transition-colors duration-200 hover:text-[#35e1bc]"
        >
          About
        </a>
        <a
          href="https://www.linkedin.com/in/luisjmartinez/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-['Lato'] font-normal text-[18px] leading-6 text-[#e4e9eb] no-underline transition-colors duration-200 hover:text-[#35e1bc]"
        >
          LinkedIn
        </a>
        <a
          href="https://www.linkedin.com/in/luisjmartinez/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center h-10 w-[130px] px-6 py-3 rounded-[32px] border-2 border-white font-['Lato'] font-bold text-[16px] leading-6 text-white no-underline whitespace-nowrap transition-all duration-200 hover:bg-white/[0.08] hover:-translate-y-0.5"
        >
          Let's Connect
        </a>
      </div> */}
    </nav>
  );
}
