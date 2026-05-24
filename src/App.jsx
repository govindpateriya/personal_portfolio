import React from 'react';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { CustomCursor } from './components/CustomCursor';
import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { HeroDivider } from './components/HeroDivider';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-bg-dark text-text-white relative overflow-hidden">
      {/* Grain texture overlay */}
      <div className="grain-overlay"></div>

      {/* Custom cursor */}
      <CustomCursor />

      {/* Scroll progress bar */}
      <ScrollProgress />

      {/* Floating background orbs */}
      <div className="orb orb-purple" style={{ top: '5%', left: '-10%' }}></div>
      <div className="orb orb-pink" style={{ top: '45%', right: '-8%' }}></div>

      {/* Navbar */}
      <Navbar />

      <main>
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Technical Skills Section */}
        <Skills />

        {/* 3. Work Experience Section */}
        <Experience />

        {/* 4. Orbital Logo Divider */}
        <HeroDivider />

        {/* 5. Projects Section */}
        <Projects />

        {/* 6. Contact Section */}
        <Contact />
      </main>

      {/* 7. Footer */}
      <Footer />
    </div>
  );
}

export default App;
