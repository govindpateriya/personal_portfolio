import { ArrowUpRight, Lock } from 'lucide-react';
import { projects } from '../data/portfolio';
import { btnSecondary, chip } from '../lib/styles';
import { BrowserMock } from './BrowserMock';
import { Reveal, Section } from './ui';

const hostOf = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

const CaseStudy = ({ project, index }) => {
  const flip = index % 2 === 1;
  return (
    <Reveal>
      <article
        id={`work-${project.slug}`}
        aria-labelledby={`work-${project.slug}-title`}
        className="grid items-center gap-8 rounded-[28px] border border-line bg-card p-4 sm:p-8 lg:grid-cols-2 lg:gap-14 lg:p-10"
      >
        <div className={flip ? 'lg:order-2' : ''}>
          <BrowserMock url={project.live ? hostOf(project.live) : 'private client project'} kind={project.mock} />
        </div>

        <div className="flex min-w-0 flex-col gap-5 px-1 pb-2 sm:px-0 sm:pb-0">
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em]">
            <span className="text-accent-ink">{String(index + 1).padStart(2, '0')}</span>
            <span className="text-subtle">{project.tag}</span>
          </p>
          <h3 id={`work-${project.slug}-title`} className="text-3xl font-semibold tracking-[-0.03em] sm:text-[40px]">
            {project.shortName}
          </h3>
          <p className="text-base leading-relaxed text-pretty text-muted">{project.summary}</p>

          <dl className="divide-y divide-line border-t border-line">
            {project.caseStudy.map(([label, text]) => (
              <div key={label} className="grid grid-cols-[88px_1fr] gap-4 py-3">
                <dt className={`pt-0.5 font-mono text-xs ${label === 'Result' ? 'text-leaf' : 'text-subtle'}`}>{label}</dt>
                <dd className={`text-[15px] leading-relaxed ${label === 'Result' ? 'text-foreground' : 'text-muted'}`}>
                  {text}
                </dd>
              </div>
            ))}
          </dl>

          <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
            {project.stack.map((s) => (
              <li key={s} className={chip}>
                {s}
              </li>
            ))}
          </ul>

          <div>
            {project.live ? (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className={`${btnSecondary} group`}>
                Visit live site
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : (
              <p className="inline-flex items-center gap-2 font-mono text-[13px] text-subtle">
                <Lock size={13} aria-hidden="true" />
                Private client project — details on request
              </p>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
};

export const Work = () => (
  <Section
    id="work"
    index="01"
    eyebrow="Selected work"
    title="Case studies from real products, not tutorials."
    accent="real products"
    description="Three production platforms I helped build — what the problem was, what I did, and what changed."
  >
    <div className="flex flex-col gap-6 sm:gap-8">
      {projects.map((project, i) => (
        <CaseStudy key={project.slug} project={project} index={i} />
      ))}
    </div>
  </Section>
);
