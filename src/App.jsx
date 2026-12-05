import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Impact } from './components/Impact';
import { Work } from './components/Work';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Principles } from './components/Principles';
import { Stack } from './components/Stack';
import { Process } from './components/Process';
import { Contact } from './components/Contact';
import { NotFound } from './components/NotFound';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { Toaster } from './components/Toaster';
import { BackToTop } from './components/BackToTop';

// Single-page site: "/" is the portfolio, any other path is the 404 page.
// (vercel.json rewrites unknown paths to index.html so this check can run.)
const isHome = ['/', '/index.html'].includes(window.location.pathname);

function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  // The browser tries to jump to #section before React has rendered it,
  // so shared links like /#projects would land at the top. Scroll once mounted.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  // ⌘K / Ctrl+K opens the command menu from anywhere.
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    // reducedMotion="user" makes every Framer Motion animation respect the OS setting.
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-background"
      >
        Skip to content
      </a>

      <Navbar onOpenPalette={openPalette} />

      <main id="main" tabIndex={-1} className="outline-none">
        {isHome ? (
          <>
            <Hero onOpenPalette={openPalette} />
            <Impact />
            <Work />
            <About />
            <Experience />
            <Principles />
            <Stack />
            <Process />
            <Contact />
          </>
        ) : (
          <NotFound />
        )}
      </main>

      <Footer />
      <CommandPalette open={paletteOpen} onClose={closePalette} />
      {isHome && <BackToTop />}
      <Toaster />
    </MotionConfig>
  );
}

export default App;
