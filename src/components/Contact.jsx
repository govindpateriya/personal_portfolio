import React from 'react';
import { motion } from 'framer-motion';
import { Magnetic } from './Magnetic';

export const Contact = () => {
  const socials = [
    {
      name: 'GitHub',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      ),
      url: 'https://github.com/govindpateriya',
      hoverClass: 'hover:text-accent-purple hover:shadow-[0_0_15px_rgba(124,58,237,0.5)] hover:border-accent-purple/40'
    },
    {
      name: 'LinkedIn',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
      url: 'https://linkedin.com/in/govind-r-pateriya',
      hoverClass: 'hover:text-accent-cyan hover:shadow-[0_0_15px_rgba(6,182,212,0.5)] hover:border-accent-cyan/40'
    }
  ];

  return (
    <section id="contact" className="relative py-28 px-6 overflow-hidden flex flex-col justify-center items-center">
      {/* Background glow */}
      <div className="absolute bottom-0 w-full h-[400px] bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.06)_0%,transparent_70%)] pointer-events-none"></div>

      <div className="relative z-10 max-w-3xl w-full text-center flex flex-col items-center">

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold font-heading text-text-white tracking-tight mb-6"
          id="contact-heading"
        >
          Let's Work <span className="gradient-text">Together</span>
        </motion.h2>

        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 60 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="h-0.5 bg-gradient-to-r from-accent-purple to-accent-pink mb-10 rounded-full"
        ></motion.div>

        {/* Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="text-lg md:text-xl text-text-purple/85 leading-relaxed font-body max-w-2xl mb-14"
        >
          I'm currently open to new opportunities. Whether you have a project in mind
          or just want to connect — my inbox is always open.
        </motion.p>

        {/* Email */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-16"
        >
          <a
            href="mailto:govpateriya07@gmail.com"
            className="text-xl md:text-3xl font-body font-bold text-accent-pink hover:text-accent-violet transition-colors duration-300 relative group py-2"
            style={{ textShadow: '0 0 15px rgba(236,72,153,0.15)' }}
            id="contact-email"
          >
            govpateriya07@gmail.com
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-accent-pink to-accent-violet transition-all group-hover:w-full shadow-[0_0_8px_#ec4899]"></span>
          </a>
        </motion.div>
        {/* Phone */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-16"
        >
          <a
            href="tel:+919109351616"
            className="text-xl md:text-3xl font-body font-bold text-accent-pink hover:text-accent-violet transition-colors duration-300 relative group py-2"
            style={{ textShadow: '0 0 15px rgba(236,72,153,0.15)' }}
            id="contact-phone"
          >
            +91 9109351616
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-accent-pink to-accent-violet transition-all group-hover:w-full shadow-[0_0_8px_#ec4899]"></span>
          </a>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex justify-center gap-5"
        >
          {socials.map((social) => (
            <Magnetic key={social.name} range={30} strength={0.4}>
              <motion.a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-12 h-12 rounded-xl flex items-center justify-center border border-card-border bg-bg-deep/80 text-text-purple/70 transition-all duration-300 ${social.hoverClass}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label={social.name}
                id={`social-${social.name.toLowerCase()}`}
              >
                {social.icon}
              </motion.a>
            </Magnetic>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
