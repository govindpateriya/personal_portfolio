import { experiences } from '../data/portfolio';
import { Chip, Reveal, Section, SpotlightCard } from './ui';

// Emphasise numbers like "30%", "20+" and "10,000+" inside bullet text.
const METRIC = /(\d[\d,]*(?:\+|%))/g;
const highlightMetrics = (text) =>
  text.split(METRIC).map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-foreground">
        {part}
      </strong>
    ) : (
      part
    )
  );

export const Experience = () => (
  <Section
    id="experience"
    index="02"
    eyebrow="Experience"
    title="Where I've worked"
    description="3+ years shipping production applications used by 10,000+ people."
  >
    <ol className="relative ml-1.5 border-l border-line sm:ml-2">
      {experiences.map((exp, idx) => (
        <li key={`${exp.company}-${exp.role}`} className="relative pb-10 pl-6 last:pb-0 sm:pl-10">
          {/* Timeline dot */}
          <span
            aria-hidden="true"
            className={`absolute -left-[6px] top-7 h-[11px] w-[11px] rounded-full border-2 border-background ${
              exp.isCurrent ? 'bg-accent ring-4 ring-accent/20' : 'bg-line-strong'
            }`}
          />

          <Reveal delay={idx * 0.05}>
            <SpotlightCard as="article" className="p-5 sm:p-7">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">{exp.role}</h3>
                  <p className="mt-1 flex flex-wrap items-center gap-2 text-muted">
                    {exp.company}
                    {exp.badge && <Chip>{exp.badge}</Chip>}
                    {exp.isCurrent && <Chip className="border-accent/30 text-accent-ink">Current</Chip>}
                  </p>
                </div>
                <p className="shrink-0 font-mono text-xs text-subtle sm:pt-1.5 sm:text-right">
                  {exp.duration}
                  <span className="sm:block"> · {exp.location}</span>
                </p>
              </div>

              <ul className="mt-5 space-y-3">
                {exp.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                    <span aria-hidden="true" className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-subtle" />
                    <span>{highlightMetrics(bullet)}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        </li>
      ))}
    </ol>
  </Section>
);
