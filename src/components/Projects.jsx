import { ArrowUpRight, Check, Lock } from 'lucide-react';
import { projects } from '../data/portfolio';
import { btnSmall } from '../lib/styles';
import { GithubIcon } from './icons';
import { Chip, Reveal, Section, SpotlightCard } from './ui';

const getHostname = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return null;
  }
};

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const ProjectCard = ({ project, index }) => {
  const headingId = `project-${slug(project.shortName)}`;
  const hostname = project.live ? getHostname(project.live) : null;

  return (
    <SpotlightCard as="article" aria-labelledby={headingId} className="p-6 sm:p-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-4">
          <span className="pt-1 font-mono text-sm text-subtle" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div>
            <h3 id={headingId} className="text-xl font-semibold tracking-tight text-balance sm:text-2xl">
              {project.name}
            </h3>
            {hostname && <p className="mt-1 font-mono text-xs text-subtle">{hostname}</p>}
          </div>
        </div>

        <div className="flex shrink-0 gap-2 pl-9 sm:pl-0">
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className={btnSmall}>
              Live site
              <ArrowUpRight size={14} aria-hidden="true" />
              <span className="sr-only">for {project.shortName} (opens in a new tab)</span>
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className={btnSmall}>
              <GithubIcon className="h-3.5 w-3.5" />
              Code
              <span className="sr-only">for {project.shortName} (opens in a new tab)</span>
            </a>
          )}
          {!project.live && !project.github && (
            <Chip>
              <Lock size={12} aria-hidden="true" />
              Private project
            </Chip>
          )}
        </div>
      </div>

      <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-muted sm:pl-9">{project.desc}</p>

      {/* Highlights */}
      <ul className="mt-6 grid gap-3 border-t border-line pt-6 sm:grid-cols-3 sm:pl-9">
        {project.highlights.map((highlight) => (
          <li key={highlight} className="flex items-start gap-2.5 text-sm">
            <Check size={16} className="mt-0.5 shrink-0 text-accent-ink" aria-hidden="true" />
            {highlight}
          </li>
        ))}
      </ul>

      {/* Stack */}
      <ul className="mt-6 flex flex-wrap gap-2 sm:pl-9" aria-label="Tech stack">
        {project.stack.map((tech) => (
          <li key={tech}>
            <Chip>{tech}</Chip>
          </li>
        ))}
      </ul>
    </SpotlightCard>
  );
};

export const Projects = () => (
  <Section
    id="projects"
    index="03"
    eyebrow="Projects"
    title="Selected work"
    description="Production apps I've built — from real-time video streaming to role-based management platforms."
  >
    <div className="grid gap-4 sm:gap-6">
      {projects.map((project, index) => (
        <Reveal key={project.name} delay={index * 0.05}>
          <ProjectCard project={project} index={index} />
        </Reveal>
      ))}
    </div>
  </Section>
);
