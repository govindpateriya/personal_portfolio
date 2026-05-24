import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Magnetic } from './Magnetic';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-bg-dark/80 backdrop-blur-2xl border-b border-[rgba(139,92,246,0.15)] py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center max-w-6xl">
          {/* Logo: Stylized "G" Monogram */}
          <a href="#home" className="group flex items-center gap-2.5" id="logo">
            <div className="w-10 h-10 rounded-xl bg-bg-deep border border-card-border flex items-center justify-center shadow-[0_0_15px_rgba(124,58,237,0.2)] group-hover:border-accent-purple/50 group-hover:shadow-[0_0_25px_rgba(124,58,237,0.35)] transition-all duration-300">
              <span className="text-xl font-heading font-black gradient-text select-none">
                G
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="nav-link-underline text-xs font-body uppercase tracking-[0.18em] text-text-purple/80 hover:text-accent-pink transition-colors font-semibold py-1.5"
                id={`nav-${link.name.toLowerCase()}`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden w-10 h-10 rounded-xl bg-bg-deep border border-card-border flex items-center justify-center text-text-white hover:text-accent-pink transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            id="mobile-menu-toggle"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full sm:w-80 bg-bg-deep/98 backdrop-blur-2xl border-l border-card-border z-[60] p-8 flex flex-col md:hidden"
            id="mobile-menu"
          >
            <div className="flex justify-between items-center mb-16 mt-4">
              <span className="text-xl font-heading font-extrabold gradient-text">Menu</span>
              <button
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 rounded-xl bg-bg-dark border border-card-border flex items-center justify-center text-text-white hover:text-accent-pink"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex flex-col gap-8 mb-auto">
              {navLinks.map((link, idx) => (
                <motion.a
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  key={link.name}
                  href={link.href}
                  className="text-2xl font-heading font-bold text-text-white hover:text-accent-pink transition-colors w-fit"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-auto border-t border-card-border/40 pt-8"
            >
              <a
                href="#contact"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-accent-purple to-accent-pink text-text-white font-body font-bold uppercase tracking-widest text-xs text-center block hover:opacity-90 transition-opacity"
                onClick={() => setIsOpen(false)}
              >
                Get In Touch
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
