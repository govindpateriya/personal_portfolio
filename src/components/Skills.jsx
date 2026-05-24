import React from 'react';
import { motion } from 'framer-motion';

export const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      skills: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3']
    },
    {
      title: 'Frontend',
      skills: ['React.js', 'Next.js', 'Vue.js (Vue 3)', 'Redux', 'Pinia', 'TanStack Query']
    },
    {
      title: 'UI & Design',
      skills: ['Tailwind CSS', 'Bootstrap', 'Material UI', 'Storybook']
    },
    {
      title: 'Backend/API',
      skills: ['Node.js', 'Express.js', 'REST API', 'WebSockets', 'Socket.io', 'JWT']
    },
    {
      title: 'Concepts',
      skills: ['Micro-Frontend (single-spa)', 'Web Performance', 'Async Patterns', 'i18n', 'Accessibility']
    },
    {
      title: 'Testing',
      skills: ['Jest', 'Cypress']
    },
    {
      title: 'Tools',
      skills: ['Git', 'GitHub', 'Webpack', 'Cursor', 'Claude AI']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="about" className="relative py-28 px-6 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] radial-glow-purple opacity-20 pointer-events-none"></div>

      <div className="container mx-auto max-w-5xl relative z-10">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[13px] font-body font-bold text-accent-purple uppercase tracking-[0.5em] mb-3"
          >
            Technical Skills
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-extrabold font-heading text-text-white tracking-tight"
          >
            My Tech <span className="gradient-text">Stack</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="h-0.5 bg-gradient-to-r from-accent-purple to-accent-pink mx-auto mt-3 rounded-full"
          ></motion.div>
        </div>

        {/* Skill Groups */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col gap-8"
        >
          {skillCategories.map((cat) => (
            <motion.div
              key={cat.title}
              variants={itemVariants}
              className="glass-card p-6 md:p-8 rounded-2xl hover:border-accent-purple/40 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-5">
                {/* Category Title */}
                <div className="md:w-44 flex-shrink-0">
                  <h3 className="text-sm font-body font-bold text-text-purple tracking-widest uppercase border-l-2 border-accent-pink pl-3">
                    {cat.title}
                  </h3>
                </div>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-3">
                  {cat.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-4 py-2 rounded-xl bg-bg-deep border border-card-border text-xs font-body font-medium text-text-white/90 hover:text-accent-pink hover:border-accent-pink/40 hover:shadow-[0_0_15px_rgba(236,72,153,0.2)] transition-all duration-300 cursor-default select-none"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
