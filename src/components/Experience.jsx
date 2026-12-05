import { ArrowUpRight, Award, GraduationCap } from 'lucide-react';
import { education, experiences } from '../data/portfolio';
import { chip } from '../lib/styles';
import { Reveal, Section } from './ui';

// Shorter, scannable versions of the resume bullets.
const HIGHLIGHTS = {
  'Dev Technosys': [
    'Cut page load time 30% with memoisation, lazy loading and code splitting — Core Web Vitals Poor → Good.',
    'Built 20+ reusable React components used by 3 product teams; features ship 25% faster.',
    'Keep apps for 10K+ users stable; critical bugs fixed 40% faster.',
  ],
  'Synarion IT Solutions': [
    'Delivered full-stack apps with end-to-end REST API integration.',
    'Introduced Redux state management — 35% fewer state-related bugs across a 10K-line codebase.',
  ],
};

const formatPeriod = (duration, isCurrent) => {
  const [start, end] = duration.split('–').map((s) => s.trim());
  return `${start} — ${isCurrent ? 'Present' : end}`;
};

export const Experience = () => (
  <Section id="experience" index="03" eyebrow="Experience" title="Where I’ve been shipping." accent="shipping.">
    <div className="grid gap-6 lg:grid-cols-2">
      {experiences.map((job, i) => (
        <Reveal key={job.company} delay={i * 0.08}>
          <article
            className={`flex h-full flex-col gap-5 rounded-3xl border bg-card p-6 sm:p-8 ${
              job.isCurrent ? 'border-accent/45' : 'border-line'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-[13px] text-subtle">{formatPeriod(job.duration, job.isCurrent)}</p>
              {job.isCurrent && (
                <span className="inline-flex items-center gap-2 rounded-full bg-leaf/12 px-3 py-1 font-mono text-xs text-leaf">
                  <span className="h-1.5 w-1.5 rounded-full bg-leaf" aria-hidden="true" />
                  Current role
                </span>
              )}
            </div>
            <div>
              <h3 className="text-2xl font-semibold tracking-[-0.02em] sm:text-[26px]">{job.role}</h3>
              <p className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                <span className="font-medium text-accent-ink">{job.company}</span>
                {job.badge && <span className={chip}>{job.badge}</span>}
                <span className="text-sm text-subtle">· {job.location}</span>
              </p>
            </div>
            <ul className="flex flex-col gap-3">
              {(HIGHLIGHTS[job.company] ?? job.bullets).map((point) => (
                <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                  <ArrowUpRight size={15} className="mt-1 shrink-0 text-accent-ink" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      ))}
    </div>

    <Reveal delay={0.1}>
      <ul className="mt-6 grid gap-4 sm:grid-cols-3">
        {education.map((ed) => {
          const Icon = ed.type === 'degree' ? GraduationCap : Award;
          return (
            <li key={ed.title} className="flex items-center gap-4 rounded-2xl border border-line bg-card px-5 py-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-elevated text-accent-ink">
                <Icon size={18} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[15px] font-medium">{ed.title.replace(' Certification', '')}</span>
                <span className="block truncate text-[13px] text-subtle">
                  {ed.type === 'degree' ? `${ed.org} · 2018 — 2021` : ed.org.replace(' (NamasteDev.com)', '')}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </Reveal>
  </Section>
);
