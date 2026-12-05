import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, X } from 'lucide-react';
import { navLinks, profile } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';
import { modKey } from '../lib/actions';
import { btnPrimary, iconBtn, kbd } from '../lib/styles';
import { ThemeToggle } from './ThemeToggle';
import { Logo } from './ui';

const SECTION_IDS = navLinks.map((link) => link.id);

export const Navbar = ({ onOpenPalette }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  // Solid background once scrolled; hide while scrolling down, reveal on scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (Math.abs(y - lastY) < 8) return; // ignore tiny jitters
      setHidden(y > lastY && y > 160);
      lastY = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const solid = scrolled || menuOpen;
  const isHidden = hidden && !menuOpen;

  return (
    <header
      // Keyboard users tabbing into the nav always get it back on screen.
      onFocusCapture={() => setHidden(false)}
      className={`fixed inset-x-0 top-0 z-50 border-b pt-[env(safe-area-inset-top)] transition-[background-color,border-color,transform] duration-300 ${
        solid ? 'border-line bg-background/80 backdrop-blur-xl' : 'border-transparent bg-transparent'
      } ${isHidden ? '-translate-y-full' : 'translate-y-0'}`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-3 px-5 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#home" onClick={closeMenu} className="group flex items-center gap-2.5" aria-label={`${profile.name} — home`}>
          <Logo />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative rounded-full px-3 py-1.5 text-sm transition-colors ${
                    isActive ? 'text-foreground' : 'text-muted hover:text-foreground'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-foreground/[0.06]"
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
            className="hidden h-9 items-center gap-2 rounded-full border border-line bg-card pl-3 pr-1.5 text-sm text-subtle transition-colors hover:border-line-strong hover:text-foreground sm:flex"
            aria-label="Open command menu"
          >
            <Search size={14} aria-hidden="true" />
            <span className="pr-3">Search</span>
            <kbd className={kbd}>{modKey} K</kbd>
          </button>
          <button type="button" onClick={onOpenPalette} className={`${iconBtn} sm:hidden`} aria-label="Open command menu">
            <Search size={16} aria-hidden="true" />
          </button>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className={`${iconBtn} md:hidden`}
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
            className="overflow-hidden border-t border-line md:hidden"
          >
            <ul className="flex flex-col px-3 py-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={closeMenu}
                    aria-current={activeId === link.id ? 'true' : undefined}
                    className={`flex items-center justify-between rounded-xl px-3 py-3 text-base transition-colors hover:bg-foreground/[0.05] ${
                      activeId === link.id ? 'text-foreground' : 'text-muted'
                    }`}
                  >
                    {link.name}
                    {activeId === link.id && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />}
                  </a>
                </li>
              ))}
            </ul>
            <div className="px-5 pb-5">
              <a href="#contact" onClick={closeMenu} className={`${btnPrimary} w-full`}>
                Get in touch
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
