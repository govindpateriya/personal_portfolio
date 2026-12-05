import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, Search, X } from 'lucide-react';
import { navLinks, profile } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';
import { modKey } from '../lib/actions';
import { iconBtn, kbd } from '../lib/styles';
import { ThemeToggle } from './ThemeToggle';
import { Logo } from './ui';

const SECTION_IDS = navLinks.map((link) => link.id);

export const Navbar = ({ onOpenPalette }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  // Hide while scrolling down, reveal on scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 8) return; // ignore tiny jitters
      setHidden(y > lastY && y > 200);
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const isHidden = hidden && !menuOpen;

  return (
    <header
      // Keyboard users tabbing into the nav always get it back on screen.
      onFocusCapture={() => setHidden(false)}
      className={`fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] transition-transform duration-300 sm:pt-5 ${
        isHidden ? '-translate-y-[130%]' : 'translate-y-0'
      }`}
    >
      <div className="mx-auto w-fit max-w-full rounded-[28px] border border-line bg-card/80 shadow-lg shadow-black/20 backdrop-blur-xl max-lg:w-full max-lg:max-w-xl">
        <nav aria-label="Main" className="flex h-14 items-center justify-between gap-6 pl-4 pr-2 sm:gap-8 sm:pl-5">
          <a href="/#home" onClick={closeMenu} className="group shrink-0" aria-label={`${profile.name} — home`}>
            <Logo />
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`/#${link.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${
                      isActive ? 'text-foreground' : 'text-muted hover:text-foreground'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-foreground/[0.08]"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    {link.name}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              className="hidden h-10 items-center gap-2.5 rounded-full border border-line pl-3.5 pr-2 text-[13px] text-subtle transition-colors hover:border-line-strong hover:text-foreground xl:flex"
              aria-label="Open command menu"
            >
              <Search size={14} aria-hidden="true" />
              Search
              <kbd className={kbd}>{modKey} K</kbd>
            </button>
            <button type="button" onClick={onOpenPalette} className={`${iconBtn} xl:hidden`} aria-label="Open command menu">
              <Search size={16} aria-hidden="true" />
            </button>
            <ThemeToggle />
            <a
              href="/#contact"
              className="hidden h-10 items-center gap-2 rounded-full bg-accent px-4 text-sm font-medium text-[#1a0f08] transition hover:brightness-110 sm:inline-flex"
            >
              Hire me
              <ArrowRight size={15} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className={`${iconBtn} lg:hidden`}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="overflow-hidden border-t border-line lg:hidden"
            >
              <ul className="flex flex-col p-2">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`/#${link.id}`}
                      onClick={closeMenu}
                      aria-current={activeId === link.id ? 'true' : undefined}
                      className={`flex items-center justify-between rounded-2xl px-3 py-3 text-base transition-colors hover:bg-foreground/[0.05] ${
                        activeId === link.id ? 'text-foreground' : 'text-muted'
                      }`}
                    >
                      {link.name}
                      {activeId === link.id && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="p-3 pt-0 sm:hidden">
                <a
                  href="/#contact"
                  onClick={closeMenu}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent font-medium text-[#1a0f08]"
                >
                  Hire me
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
