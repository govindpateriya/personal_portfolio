import React from 'react';
import { motion } from 'framer-motion';

export const HeroDivider = () => {
  return (
    <section className="relative py-28 overflow-hidden flex flex-col justify-center items-center" style={{ background: '#030305' }}>
      {/* Deep radial glow behind monogram */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] radial-glow-purple opacity-60 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] radial-glow-pink opacity-30 pointer-events-none"></div>

      <div className="relative z-10 flex flex-col items-center justify-center">
        {/* Orbital Ring Container */}
        <div className="relative w-64 h-64 md:w-72 md:h-72 flex items-center justify-center">

          {/* Orbital Ring 1: SVG rotating ellipse */}
          <svg
            className="absolute inset-0 w-full h-full animate-orbit"
            viewBox="0 0 200 200"
            fill="none"
            aria-hidden="true"
          >
            <ellipse
              cx="100"
              cy="100"
              rx="95"
              ry="95"
              stroke="rgba(124,58,237,0.3)"
              strokeWidth="1"
              strokeDasharray="8 6"
            />
            {/* Satellite dot */}
            <circle cx="100" cy="5" r="4" fill="#7c3aed">
              <animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite" />
            </circle>
          </svg>

          {/* Orbital Ring 2: Counter-clockwise */}
          <svg
            className="absolute w-[80%] h-[80%] animate-orbit-reverse"
            viewBox="0 0 200 200"
            fill="none"
            aria-hidden="true"
            style={{ top: '10%', left: '10%' }}
          >
            <ellipse
              cx="100"
              cy="100"
              rx="95"
              ry="95"
              stroke="rgba(236,72,153,0.2)"
              strokeWidth="1"
            />
            <circle cx="195" cy="100" r="3" fill="#ec4899">
              <animate attributeName="opacity" values="0.6;1;0.6" dur="3s" repeatCount="indefinite" />
            </circle>
          </svg>

          {/* Glowing Monogram Center */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="absolute w-32 h-32 md:w-36 md:h-36 rounded-full bg-bg-deep/80 border border-card-border backdrop-blur-md flex items-center justify-center shadow-[inset_0_0_20px_rgba(124,58,237,0.15)]"
          >
            <span className="text-7xl md:text-8xl font-heading font-extrabold gradient-text select-none animate-pulse-glow tracking-tighter leading-none">
              G
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
