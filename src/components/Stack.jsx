import { stack } from '../data/portfolio';
import { chip } from '../lib/styles';
import { Reveal, Section, SpotlightCard } from './ui';

const Tile = ({ group, hot }) => (
  <SpotlightCard
    className={`flex h-full flex-col gap-5 p-6 sm:p-7 ${
      hot ? 'border-accent/35 bg-gradient-to-br from-accent/[0.16] to-card to-60%' : ''
    }`}
  >
    <div className="flex items-baseline justify-between gap-3">
      <h3 className="text-xl font-semibold tracking-[-0.02em]">{group.title}</h3>
      <span className="font-mono text-xs text-subtle">{group.tag}</span>
    </div>
    <ul className="flex flex-wrap gap-2">
      {group.skills.map((s) => (
        <li key={s} className={chip}>
          {s}
        </li>
      ))}
    </ul>
    {group.feature && (
      <div className="mt-auto pt-4">
        <p className="text-4xl font-semibold tracking-[-0.05em] sm:text-5xl lg:text-[56px]">{group.feature}</p>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{group.note}</p>
      </div>
    )}
  </SpotlightCard>
);

export const Stack = () => {
  const featured = stack.filter((g) => g.feature);
  const rest = stack.filter((g) => !g.feature);
  return (
    <Section id="stack" index="05" eyebrow="Stack" title="The tools I reach for every day." accent="every day.">
      <div className="flex flex-col gap-5">
        <div className="grid gap-5 lg:grid-cols-2">
          {featured.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.08} className="h-full">
              <Tile group={group} hot={i === 0} />
            </Reveal>
          ))}
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {rest.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.08} className="h-full">
              <Tile group={group} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
};
