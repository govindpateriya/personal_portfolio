import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

export const Projects = () => {
  const projects = [
    {
      name: 'MS Club — Video Streaming Application',
      stack: 'Vue.js  •  Pinia  •  Node.js  •  Socket.io  •  REST API',
      tags: ['Vue.js', 'Node.js', 'Socket.io', 'Pinia'],
      desc: 'Built a full-stack video streaming platform with Vue.js and Node.js, integrating secure REST APIs for authentication, payments, and real-time data flow via Socket.io. Implemented Jest unit tests for critical components.',
      // github: '#',
      live: 'https://msclublive.devtechnosys.tech/',
    },
    {
      name: 'AIE Platform',
      stack: 'Next.js  •  Material UI  •  REST API',
      tags: ['Next.js', 'Material UI', 'SSR'],
      desc: 'Engineered role-based frontend interfaces for large-scale user management using Next.js SSR, boosting SEO rankings and cutting time-to-interactive. Built a Material UI component library with consistent design tokens.',
      // github: '#',
      live: 'https://aie.ac/',
    },
    {
      name: 'Law Firm Management Platform',
      stack: 'React.js  •  Tailwind CSS  •  REST API',
      tags: ['React.js', 'Tailwind CSS', 'RBAC'],
      desc: 'Built scalable React.js components with REST API integration for real-time data sync, dynamic filtering, sorting, and search for case/client management. Enforced RBAC for Admin, Lawyer, and Staff roles with fully responsive layouts.',
      github: '#',
      live: '#',
    }
  ];

  return (
    <section id="projects" className="relative py-28 px-6 overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] radial-glow-pink opacity-20 pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] radial-glow-purple opacity-25 pointer-events-none"></div>

      <div className="container mx-auto max-w-6xl relative z-10">

        {/* Section Title */}
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-body font-bold text-accent-pink uppercase tracking-[0.5em] mb-3"
          >
            Key Projects
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-extrabold font-heading text-text-white tracking-tight"
          >
            Featured <span className="gradient-text">Projects</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="h-1 bg-gradient-to-r from-accent-purple to-accent-pink mx-auto mt-4 rounded-full"
          ></motion.div>
        </div>

        {/* Project Cards - Alternating */}
        <div className="flex flex-col gap-24">
          {projects.map((proj, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <div
                key={idx}
                className={`flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16 ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
              >
                {/* Text Content */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                  className="w-full lg:w-[55%] flex flex-col items-start"
                >
                  <h3 className="text-2xl md:text-3xl font-heading font-extrabold text-text-white tracking-tight mb-4">
                    {proj.name}
                  </h3>

                  <p className="text-xs font-body text-text-muted tracking-wider mb-4">
                    {proj.stack}
                  </p>

                  {/* Description card */}
                  <div className="glass-card p-6 rounded-2xl mb-6 w-full relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-accent-pink rounded-full"></div>
                    <p className="text-sm text-text-purple/85 leading-relaxed font-body pl-3">
                      {proj.desc}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2.5 mb-6">
                    {proj.tags.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1.5 rounded-lg bg-bg-deep border border-card-border text-xs font-body text-accent-cyan"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-6">
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-body uppercase tracking-widest text-text-white hover:text-accent-pink transition-colors duration-300 font-bold group"
                    >
                      GitHub
                      <ExternalLink size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-body uppercase tracking-widest text-text-white hover:text-accent-cyan transition-colors duration-300 font-bold group"
                    >
                      Live
                      <ExternalLink size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>
                </motion.div>

                {/* Browser Mockup */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                  className="w-full lg:w-[42%] relative group"
                >
                  {/* Glow behind card */}
                  <div className="absolute inset-0 bg-gradient-to-r from-accent-purple/20 to-accent-pink/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                  <div className="glass-card rounded-2xl overflow-hidden transition-all duration-500 group-hover:border-accent-purple/40 group-hover:shadow-[0_0_40px_rgba(124,58,237,0.15)]">
                    {/* Browser bar */}
                    <div className="bg-bg-dark border-b border-card-border px-4 py-3 flex items-center gap-3">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
                      </div>
                      <div className="flex-1 max-w-xs bg-bg-deep/80 border border-card-border rounded-md py-1 px-3 text-[10px] font-body text-text-muted text-center truncate">
                        {proj.name.toLowerCase().replace(/\s+/g, '-').replace(/[—]/g, '')}
                      </div>
                    </div>

                    {/* Mock content */}
                    <div className="bg-[#060609] p-6 h-56 flex flex-col gap-3">
                      <div className="flex justify-between items-center pb-3 border-b border-card-border">
                        <span className="font-heading font-bold text-sm gradient-text">{proj.name.split('—')[0].trim()}</span>
                        <span className="text-[9px] font-body bg-accent-purple/15 text-accent-purple px-2 py-0.5 rounded-full border border-accent-purple/20">
                          ACTIVE
                        </span>
                      </div>

                      {/* Mock UI elements */}
                      <div className="grid grid-cols-2 gap-2.5">
                        {proj.tags.slice(0, 2).map((tag, i) => (
                          <div key={i} className="bg-bg-deep p-2.5 rounded-lg border border-card-border">
                            <p className="text-text-muted text-[9px] font-body uppercase">{tag}</p>
                            <div className="mt-1.5 h-1.5 bg-bg-dark rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${65 + i * 15}%`,
                                  background: i === 0 ? '#7c3aed' : '#ec4899',
                                  boxShadow: i === 0 ? '0 0 8px #7c3aed' : '0 0 8px #ec4899'
                                }}
                              ></div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Mock console */}
                      <div className="bg-bg-dark rounded-lg p-3 border border-card-border flex-1 font-body text-[9px] text-text-purple/60 overflow-hidden">
                        <p className="text-accent-cyan">GET /api/v1/data — 200 OK (12ms)</p>
                        <p className="text-accent-pink mt-1">POST /api/v1/auth — 201 Created</p>
                        <p className="text-text-muted mt-1">WebSocket: Connected ✓</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
