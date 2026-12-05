import { principles } from '../data/portfolio';
import { Reveal, Section } from './ui';

export const Principles = () => (
  <Section id="bring" index="04" eyebrow="What I bring" title="What you get when you hire me.">
    <ol className="grid gap-5 md:grid-cols-3">
      {principles.map((p, i) => (
        <Reveal key={p.title} delay={i * 0.08} as="li" className="flex h-full flex-col gap-5 rounded-3xl border border-line bg-card p-7">
            <span aria-hidden="true" className="font-serif text-5xl italic leading-none text-accent-ink">
              {String(i + 1).padStart(2, '0')}
            </span>
            <p className="flex-1 text-[17px] leading-relaxed text-pretty">{p.body}</p>
            <div>
              <h3 className="text-[15px] font-medium">{p.title}</h3>
              <p className="mt-1 font-mono text-xs text-subtle">Proof · {p.proof}</p>
            </div>
        </Reveal>
      ))}
    </ol>
  </Section>
);
