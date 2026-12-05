import { aboutFacts } from '../data/portfolio';
import { Reveal, Section } from './ui';

export const About = () => (
  <Section id="about" index="02" eyebrow="About" title="A developer who cares about the last 10%." accent="last 10%.">
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-start lg:gap-16">
      <Reveal className="flex max-w-2xl flex-col gap-5">
        <p className="text-lg leading-relaxed text-pretty sm:text-xl">
          I&apos;m Govind — a MERN stack developer based in Jaipur. I studied Computer Science at Gramodaya University
          and have spent the last three years turning product briefs into production React and Node.js apps.
        </p>
        <p className="text-base leading-relaxed text-pretty text-muted sm:text-[17px]">
          I like the unglamorous parts of the job: shaving seconds off load times, naming components so the next
          developer understands them, and writing the API contract before the first line of UI.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <dl className="rounded-3xl border border-line bg-card px-6 py-2">
          {aboutFacts.map(([label, value]) => (
            <div key={label} className="grid grid-cols-[104px_1fr] gap-4 border-b border-line py-4 last:border-0">
              <dt className="font-mono text-xs text-subtle">{label}</dt>
              <dd className="text-[15px]">{value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  </Section>
);
