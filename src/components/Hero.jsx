import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { Magnetic } from './Magnetic';
import { Starfield } from './Starfield';
import avatarImg from '../assets/avatar.png';

/* ── Counter sub-component ── */
const Counter = ({ end, suffix, label }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) setStarted(true);
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const endVal = parseInt(end, 10);
    const duration = 2000;
    const step = endVal / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= endVal) {
        setCount(endVal);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [started, end]);

  return (
    <div ref={ref} className="text-center">
      <span className="text-3xl md:text-4xl font-heading font-extrabold gradient-text">
        {count}{suffix}
      </span>
      <p className="text-xs text-text-muted mt-1 font-body">{label}</p>
    </div>
  );
};

/* ── Hero section ── */
export const Hero = () => {
  const [subText, setSubText] = useState('');
  const fullText = "I'm a Frontend Engineer.";

  useEffect(() => {
    let index = 0;
    let isDeleting = false;
    let timer;

    const tick = () => {
      if (!isDeleting) {
        setSubText(fullText.substring(0, index + 1));
        index++;
        if (index === fullText.length) {
          isDeleting = true;
          timer = setTimeout(tick, 3000);
        } else {
          timer = setTimeout(tick, 90);
        }
      } else {
        setSubText(fullText.substring(0, index - 1));
        index--;
        if (index === 0) {
          isDeleting = false;
          timer = setTimeout(tick, 500);
        } else {
          timer = setTimeout(tick, 45);
        }
      }
    };

    timer = setTimeout(tick, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6 pt-24 pb-20 overflow-hidden"
    >
      {/* Starfield background */}
      <Starfield />

      {/* Radial glows */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] radial-glow-purple opacity-40 pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] radial-glow-pink opacity-20 pointer-events-none"></div>

      <div className="relative z-10 max-w-6xl w-full mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-14 lg:gap-20">

          {/* ─── Left Column: Text ─── */}
          <div className="flex-1 text-center lg:text-left flex flex-col items-center lg:items-start order-2 lg:order-1">

            {/* Badge pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-purple/10 border border-accent-purple/25 mb-6"
              id="hero-badge"
            >
              <span className="text-xs font-body font-medium text-text-purple tracking-wide">
                👋 Available for work
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-[64px] font-extrabold leading-[1.08] tracking-tight mb-5 font-heading"
              id="hero-heading"
            >
              <span className="gradient-text">Building fast, scalable</span><br />
              <span className="gradient-text">web experiences.</span>
            </motion.h1>

            {/* Typewriter subheading */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="h-10 mb-5 flex items-center justify-center lg:justify-start"
            >
              <h2 className="text-xl md:text-2xl font-body text-text-purple typewriter-cursor font-medium">
                {subText}
              </h2>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-base md:text-lg text-text-purple/80 leading-relaxed font-body max-w-xl mb-10"
            >
              Frontend Engineer with 3 years of experience building
              scalable, production-grade web applications serving
              10,000+ active users. Deep expertise in React.js, Vue.js,
              Next.js, and Micro-Frontend architecture.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <Magnetic range={50} strength={0.3}>
                <a
                  href="#projects"
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-accent-purple to-accent-violet text-text-white font-body font-bold text-sm hover:shadow-[0_0_30px_rgba(124,58,237,0.4)] transition-all duration-300 flex items-center justify-center gap-2"
                  id="cta-projects"
                >
                  View Projects
                  <ArrowRight size={16} />
                </a>
              </Magnetic>
              <Magnetic range={50} strength={0.3}>
                <a
                  href="https://drive.google.com/file/d/1Qv4uBkbrdF2AI7bOSJWLa2MXtDlTuswT/view?usp=drive_link"
                  className="px-7 py-3.5 rounded-xl bg-transparent border border-card-border text-text-purple font-body font-bold text-sm hover:border-accent-pink/50 hover:text-accent-pink transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm"
                  id="cta-resume"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download Resume
                  <Download size={16} />
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* ─── Right Column: Avatar ─── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex-shrink-0 order-1 lg:order-2"
          >
            {/* Radial glow bloom */}
            <div className="absolute inset-0 rounded-full bg-accent-purple/15 blur-3xl scale-125 pointer-events-none"></div>

            {/* Rotating dashed border ring */}
            <div className="absolute -inset-5 rounded-full border-2 border-dashed border-accent-purple/30 animate-dash-rotate pointer-events-none"></div>

            {/* Solid glowing ring */}
            <div className="absolute -inset-2 rounded-full border border-accent-purple/20 pointer-events-none"></div>

            {/* Avatar */}
            {/* <div className="w-52 h-52 md:w-64 md:h-64 rounded-full overflow-hidden border-2 border-accent-purple/60 shadow-[0_0_40px_rgba(124,58,237,0.3)] bg-bg-deep relative z-10">
              <img
                src={avatarImg}
                alt="Govind Pateriya"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-out hover:scale-105"
                loading="eager"
              />
            </div> */}
          </motion.div>
        </div>

        {/* ─── Stats Row ─── */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-20 glass-card rounded-2xl p-8 md:p-10 grid grid-cols-3 gap-6 md:gap-12 max-w-2xl mx-auto lg:mx-0"
          id="hero-stats"
        >
          <Counter end="3" suffix=" Years" label="Experience" />
          <Counter end="10000" suffix="+" label="Active Users" />
          <Counter end="30" suffix="%" label="Faster Load Times" />
        </motion.div>
      </div>
    </section>
  );
};
