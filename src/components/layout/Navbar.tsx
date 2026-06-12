import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ThemePicker from '../ui/ThemePicker';
import { MenuIcon } from '../icons/MenuIcon';
import { CloseIcon } from '../icons/CloseIcon';

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  // { label: 'Work', href: '#FeaturedWork' },
  { label: 'Experience', href: '#Experience' },
  // { label: 'Freelance', href: '#Freelance' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [menuOpen]);

  // Auto-close if viewport grows past the mobile breakpoint
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && menuOpen) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav
        className={`sticky top-0 left-0 right-0 z-[100] px-6 md:px-16 lg:px-24 py-6 flex items-center justify-between transition-all duration-300 ${
          scrolled ? 'backdrop-blur-[14px]' : 'backdrop-blur-[4px]'
        }`}
      >
        {/* Left: Logo */}
        <a
          href="#Top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-['Lato'] font-bold text-2xl leading-8 text-[var(--color-primary)] tracking-[0.05em]"
        >
          LMTZ
        </a>

        {/* Desktop: links + theme picker (≥ 768px) */}
        <div className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-['Lato'] font-normal text-lg leading-6 text-[var(--color-primary)] no-underline transition-colors duration-200 hover:text-[var(--color-accent)]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="mailto:hello@lmtz.me"
            className="gradient-bg inline-flex items-center justify-center px-4 py-2 rounded-[32px] font-['Lato'] font-bold text-base leading-6 text-[#000d25] no-underline whitespace-nowrap transition-all duration-200 hover:brightness-110"
          >
            Contact Me
          </a>
          <ThemePicker />
        </div>

        {/* Mobile: theme picker + menu icon (< 768px) */}
        <div className="flex md:hidden items-center gap-3">
          <ThemePicker />
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex items-center justify-center w-8 h-8 text-[var(--color-primary)] transition-colors duration-200 hover:text-[var(--color-accent)] cursor-pointer"
          >
            {menuOpen ? <CloseIcon className="w-6 h-6 text-[var(--color-accent)]" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed inset-0 z-[99] bg-[var(--color-background)]/95 flex flex-col items-center justify-center gap-8 px-6"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="font-['Lato'] text-lg leading-6 text-primary no-underline transition-colors duration-300 ease-in-out hover:text-[var(--color-accent)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="mailto:hello@lmtz.me"
              onClick={closeMenu}
              className="gradient-bg inline-flex items-center justify-center px-6 py-3 rounded-[32px] font-['Lato'] font-bold text-base leading-6 text-[#0e1214] no-underline whitespace-nowrap transition-all duration-200 hover:brightness-110"
            >
              Contact Me
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
