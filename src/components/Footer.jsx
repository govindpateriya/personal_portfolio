import React from 'react';
import { motion } from 'framer-motion';

export const Footer = () => {
  return (
    <footer className="relative px-6 pb-10 pt-4 overflow-hidden">
      <div className="max-w-6xl mx-auto border-t border-card-border/40 pt-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-sm font-heading font-bold text-text-white"
            >
              Designed & Built by Govind Pateriya
            </motion.p>
            <p className="text-xs text-text-muted font-body mt-1">
              © 2025 — Jaipur, India
            </p>
          </div>
          <p className="text-xs text-text-muted font-body">
            Made with React.js + ❤️
          </p>
        </div>
      </div>
    </footer>
  );
};
