import React from 'react';
import { motion } from 'framer-motion';
import { Magnetic } from './Magnetic';

export const CTA = () => {
  const socials = [
    {
      name: 'GitHub',
      icon: (
        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
        </svg>
      ),
      url: 'https://github.com/govindpateriya',
      color: 'hover:text-accent-purple hover:shadow-[0_0_20px_rgba(124,58,237,0.6)] border-accent-purple/20'
    },
    {
      name: 'LinkedIn',
      icon: (
        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      ),
      url: 'https://www.linkedin.com/in/govind-r-pateriya-97842a218/',
      color: 'hover:text-accent-cyan hover:shadow-[0_0_20px_rgba(6,182,212,0.6)] border-accent-cyan/20'
    },
    {
      name: 'Twitter/X',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
      url: 'https://twitter.com',
      color: 'hover:text-white hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] border-white/10'
    },
    {
      name: 'Dribbble',
      icon: (
        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
          <path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.841c-.04-.515-.375-3.033-2.125-5.367-2.13-2.839-5.187-4.144-5.289-4.186l-.281-.116-.14.269c-.067.126-1.572 3.013-3.957 5.626-2.535-2.112-4.083-4.838-4.152-4.962l-.127-.229-.226.133c-.159.093-3.036 1.83-4.225 5.093-.761 2.086-.484 4.148-.46 4.3l.034.221.218-.04c.159-.029 4.394-.834 8.796-.134-.145.419-.297.854-.447 1.295-2.316.711-6.19 2.593-7.518 5.48-.113.245-.078.43-.075.452l.024.16.14.086c.203.125 4.606 2.766 8.529.589.658-.366 1.341-1.127 1.989-2.227 2.229.627 4.35 2.148 5.05 2.684l.178.136.126-.188c.189-.281 1.956-2.999 1.628-6.425-.015-.164-.225-2.164-.814-3.033zm-14.731-5.11c1.238 2.045 2.795 3.993 4.545 5.698-3.79-.533-7.534.218-7.733.262C4.779 11.205 6.002 9.539 7.389 8.049zm9.055 8.75c-.604 1.139-1.258 1.956-1.895 2.408-3.015 1.583-6.52-.395-6.848-.59 1.096-2.342 4.417-3.966 6.574-4.63.14-.413.284-.816.427-1.21 2.144.382 4.092.179 4.228.163-.071.936-.189 2.502-2.486 3.859z"/>
        </svg>
      ),
      url: 'https://dribbble.com',
      color: 'hover:text-accent-pink hover:shadow-[0_0_20px_rgba(236,72,153,0.6)] border-accent-pink/20'
    },
    {
      name: 'Instagram',
      icon: (
        <svg className="w-6 h-6 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
        </svg>
      ),
      url: 'https://instagram.com',
      color: 'hover:text-accent-violet hover:shadow-[0_0_20px_rgba(168,85,247,0.6)] border-accent-violet/20'
    }
  ];

  return (
    <section className="relative py-24 px-6 overflow-hidden bg-bg-dark flex justify-center items-center">
      {/* Glow effect in background */}
      <div className="absolute inset-0 radial-glow-pink opacity-40 pointer-events-none"></div>

      <div className="relative z-10 max-w-4xl w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col items-center gap-10"
        >
          {/* Banner container */}
          <div className="glass-card p-10 md:p-14 rounded-2xl border border-card-border relative overflow-hidden max-w-3xl">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent-pink to-transparent"></div>
            
            <p className="text-xl md:text-2xl text-text-purple leading-relaxed font-body font-medium tracking-wide">
              "I'm currently looking to join a cross-functional team that values bringing products to life through incredible design."
            </p>
          </div>

          {/* Social Icons Grid */}
          <div className="flex flex-wrap justify-center gap-6 mt-4">
            {socials.map((social, idx) => (
              <Magnetic key={social.name} range={40} strength={0.4}>
                <motion.a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-14 h-14 rounded-full flex items-center justify-center border bg-bg-deep text-text-purple/75 transition-all duration-300 ${social.color} hover:bg-transparent shadow-lg`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {social.icon}
                </motion.a>
              </Magnetic>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
