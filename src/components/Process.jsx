import { processSteps } from '../data/portfolio';
import { Reveal, Section } from './ui';

export const Process = () => (
  <Section
    id="process"
    index="06"
    eyebrow="How I work"
    title="From brief to production, without surprises."
    accent="without surprises."
  >
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {processSteps.map(([title, text], i) => (
        <Reveal key={title} delay={i * 0.06} as="li" className="flex h-full flex-col gap-3 rounded-3xl border border-line bg-card p-7">
            <span aria-hidden="true" className="font-serif text-[44px] italic leading-none text-accent-ink">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em]">{title}</h3>
            <p className="text-sm leading-relaxed text-muted">{text}</p>
        </Reveal>
      ))}
    </ol>
  </Section>
);
