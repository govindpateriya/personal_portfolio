import { Award, Briefcase, GraduationCap, MapPin, TrendingUp } from 'lucide-react';
import { education, experiences, impact, profile } from '../data/portfolio';
import { useLocalTime } from '../hooks/useLocalTime';
import { Terminal } from './Terminal';
import { Chip, Reveal, Section, SpotlightCard } from './ui';

const CardLabel = ({ icon: Icon, children }) => (
  <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-subtle">
    <Icon size={14} aria-hidden="true" />
    {children}
  </p>
);

export const About = () => {
  const current = experiences.find((exp) => exp.isCurrent) ?? experiences[0];
  const degree = education.find((item) => item.type === 'degree');
  const certificate = education.find((item) => item.type === 'certificate');
  const time = useLocalTime(profile.timeZone);

  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title="Full-stack developer focused on performance and scale."
      description="I cut page load times by 30% with rendering optimizations and built reusable component libraries that sped up team delivery by 25%. I work across the stack — React and Next.js on the front, Node.js, Express and MongoDB behind it."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* Interactive terminal */}
        <Reveal className="sm:col-span-2 lg:row-span-2">
          <Terminal />
        </Reveal>

        {/* Current role */}
        <Reveal delay={0.05}>
          <SpotlightCard className="flex h-full flex-col p-6">
            <CardLabel icon={Briefcase}>Currently</CardLabel>
            <p className="mt-4 text-lg font-semibold tracking-tight">{current.role}</p>
            <p className="text-muted">@ {current.company}</p>
            <div className="mt-auto flex flex-wrap gap-2 pt-5">
              <Chip>Since {current.duration.split('–')[0].trim()}</Chip>
              {current.badge && <Chip>{current.badge}</Chip>}
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Impact metrics */}
        <Reveal delay={0.1}>
          <SpotlightCard className="h-full p-6">
            <CardLabel icon={TrendingUp}>Impact</CardLabel>
            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4">
              {impact.map((item) => (
                <div key={item.label}>
                  <dt className="sr-only">{item.label}</dt>
                  <dd className="text-2xl font-semibold tracking-tight text-accent-ink">{item.value}</dd>
                  <dd className="text-xs leading-snug text-muted">{item.label}</dd>
                </div>
              ))}
            </dl>
          </SpotlightCard>
        </Reveal>

        {/* Education */}
        <Reveal>
          <SpotlightCard className="h-full p-6">
            <CardLabel icon={GraduationCap}>Education</CardLabel>
            <p className="mt-4 font-semibold leading-snug">{degree.title}</p>
            <p className="mt-1 text-sm text-muted">{degree.org}</p>
            <p className="mt-3 font-mono text-xs text-subtle">
              {degree.period} · {degree.location}
            </p>
          </SpotlightCard>
        </Reveal>

        {/* Certification */}
        <Reveal delay={0.05}>
          <SpotlightCard className="h-full p-6">
            <CardLabel icon={Award}>Certification</CardLabel>
            <p className="mt-4 font-semibold leading-snug">{certificate.title}</p>
            <p className="mt-1 text-sm text-muted">{certificate.org}</p>
          </SpotlightCard>
        </Reveal>

        {/* Location */}
        <Reveal delay={0.1} className="sm:col-span-2 lg:col-span-1">
          <SpotlightCard className="relative h-full overflow-hidden p-6">
            <div aria-hidden="true" className="bg-dots absolute inset-0 -z-10 opacity-70" />
            <CardLabel icon={MapPin}>Based in</CardLabel>
            <p className="mt-4 text-lg font-semibold tracking-tight">{profile.location}</p>
            <p className="mt-1 text-sm text-muted">
              Local time <span className="tabular-nums text-foreground">{time}</span> {profile.timeZoneLabel}
            </p>
            {profile.availableForWork && (
              <p className="mt-4 inline-flex items-center gap-2 text-sm text-leaf">
                <span className="h-2 w-2 rounded-full bg-leaf" aria-hidden="true" />
                Open to new opportunities
              </p>
            )}
          </SpotlightCard>
        </Reveal>
      </div>
    </Section>
  );
};
