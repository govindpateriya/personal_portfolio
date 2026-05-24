import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar } from 'lucide-react';

export const Experience = () => {
  const experiences = [
    {
      company: 'Dev Technosys',
      badge: 'CMMI Level 3',
      location: 'Jaipur, India',
      role: 'Frontend Developer',
      duration: 'Apr 2024 – Present',
      isCurrent: true,
      bullets: [
        'Eliminated rendering bottlenecks using React.memo, lazy loading, and code splitting — reducing page load time by 30% and improving Core Web Vitals (LCP, FID, CLS) from Poor to Good rating.',
        'Engineered a library of 20+ reusable React.js components with Storybook documentation, adopted across 3 product teams — cutting feature delivery time by 25%.',
        'Designed Micro-Frontend architecture using single-spa, enabling independent team deployments across multiple product lines.',
      ]
    },
    {
      company: 'Synarion IT Solutions',
      badge: null,
      location: 'Jaipur, India',
      role: 'React JS Developer',
      duration: 'Dec 2023 – Mar 2024',
      isCurrent: false,
      bullets: [
        'Delivered full-stack web applications with end-to-end REST API integration including pagination, caching, and error-state handling.',
        'Identified and resolved critical UI performance bottlenecks, ensuring high-quality delivery and mitigating production risks.',
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 80, damping: 15 } }
  };

  return (
    <section id="experience" className="relative py-28 px-6 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 right-0 w-[450px] h-[450px] radial-glow-purple opacity-25 pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-0 w-[350px] h-[350px] radial-glow-pink opacity-20 pointer-events-none"></div>

      <div className="container mx-auto max-w-4xl relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-extrabold font-heading text-text-white tracking-tight"
          >
            Work <span className="gradient-text">Experience</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="h-1 bg-gradient-to-r from-accent-purple to-accent-pink mx-auto mt-4 rounded-full"
          ></motion.div>
        </div>

        {/* Experience Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col gap-8"
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="glass-card relative p-8 md:p-10 rounded-2xl overflow-hidden group"
            >
              {/* Left accent line */}
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-accent-purple via-accent-violet to-accent-pink"></div>

              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-3 flex-wrap mb-2">
                    <h3 className="text-xl font-heading font-bold text-text-white group-hover:text-accent-pink transition-colors">
                      {exp.role}
                    </h3>
                    {exp.isCurrent && (
                      <span className="text-[10px] font-body font-bold text-green-400 bg-green-400/10 border border-green-400/20 px-2.5 py-0.5 rounded-full shadow-[0_0_10px_rgba(74,222,128,0.15)]">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-body text-text-purple/70 flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-text-purple">{exp.company}</span>
                    {exp.badge && (
                      <span className="text-[10px] text-accent-cyan bg-accent-cyan/5 border border-accent-cyan/15 px-2 py-0.5 rounded-full">
                        {exp.badge}
                      </span>
                    )}
                  </p>
                </div>

                <div className="flex flex-col items-start sm:items-end gap-1.5">
                  <span className="text-xs font-body text-text-muted flex items-center gap-1.5">
                    <Calendar size={12} />
                    {exp.duration}
                  </span>
                  <span className="text-xs font-body text-text-muted flex items-center gap-1.5">
                    <MapPin size={12} />
                    {exp.location}
                  </span>
                </div>
              </div>

              {/* Bullet points */}
              <ul className="space-y-4">
                {exp.bullets.map((bullet, i) => (
                  <li key={i} className="flex gap-3 text-sm text-text-purple/80 leading-relaxed font-body">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-purple flex-shrink-0"></span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
