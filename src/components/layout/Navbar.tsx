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
      className={`relative top-0 left-0 right-0 z-[100] px-24 py-8 flex items-center justify-between transition-all duration-300 lg:px-24 md:px-16 xs:px-8 ${
        scrolled ? 'bg-[rgba(13,18,20,0.9)] backdrop-blur-[8px]' : 'bg-[#0e1214]'
      }`}
    >
      {/* Left: Logo */}
      <span className="font-['Lato'] font-bold text-[24px] leading-8 text-[#e4e9eb] tracking-[0.05em]">
        LMTZ
      </span>

      {/* Right: Links + CTA */}
      <div className="flex items-center gap-8">
        <a
          href="#about"
          className="font-['Lato'] font-normal text-[18px] leading-6 text-[#e4e9eb] no-underline transition-colors duration-200 hover:text-[#35e1bc]"
        >
          About
        </a>
        <a
          href="#Process"
          rel="noopener noreferrer"
          className="font-['Lato'] font-normal text-[18px] leading-6 text-[#e4e9eb] no-underline transition-colors duration-200 hover:text-[#35e1bc]"
        >
          Process
        </a>
        <a
          href="#resume"
          className="inline-flex items-center justify-center h-10 px-6 py-3 rounded-[32px] border-2 border-white font-['Lato'] font-bold text-[16px] leading-6 text-white no-underline whitespace-nowrap transition-all duration-200 hover:bg-white/[0.08] hover:-translate-y-0.5"
        >
          Resume
        </a>
      </div>

      {/* Theme Selector */}
      <div className="-translate-x-1/2 absolute border flex gap-6 items-center justify-center left-1/2 px-4">
        {/* Sun */}
        <div className="flex flex-row items-center self-stretch">
          <button className="aspect-square block cursor-pointer h-6 overflow-clip relative shrink-0">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#e4e9eb]">
              <circle cx="12" cy="12" r="5" fill="currentColor"/>
              <path d="M12 1v2M12 21v2M1 12h2M21 12h2M3.34 3.34l1.41 1.41M19.07 19.07l1.41 1.41M3.34 20.66l1.41-1.41M19.07 4.93l1.41-1.41" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </button>
        </div>

        {/* Colors */}
        <div className="flex gap-4 items-center justify-center relative shrink-0">
          <button className="relative shrink-0 w-5 h-5 rounded-full bg-[#21F4FF] cursor-pointer"></button>
          <button className="relative shrink-0 w-5 h-5 rounded-full bg-[#F4D818] cursor-pointer"></button>
          <button className="relative shrink-0 w-5 h-5 rounded-full bg-[#FC1B88] cursor-pointer"></button>
        </div>

        {/* Moon */}
        <div className="overflow-clip relative shrink-0 w-6 h-6">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#e4e9eb]">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="currentColor"/>
          </svg>
        </div>
      </div>
    </nav>
  );
}
