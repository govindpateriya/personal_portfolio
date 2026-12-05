import { CodeXml, Database, LayoutTemplate, Palette, Server, Sparkles } from 'lucide-react';
import { skillCategories } from '../data/portfolio';
import { Chip, Reveal, Section, SpotlightCard } from './ui';

const ICONS = {
  Languages: CodeXml,
  Frontend: LayoutTemplate,
  'UI/Styling': Palette,
  'Backend & APIs': Server,
  'Database & DevOps': Database,
  'Tools & AI': Sparkles,
};

export const Skills = () => (
  <Section
    id="skills"
    index="04"
    eyebrow="Skills"
    title="Tools of the trade"
    description="The stack I use to take products from idea to production."
  >
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {skillCategories.map((category, idx) => {
        const Icon = ICONS[category.title] ?? Sparkles;
        return (
          <li key={category.title}>
            <Reveal delay={(idx % 3) * 0.05} className="h-full">
              <SpotlightCard className="h-full p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-background text-accent-ink">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="font-semibold tracking-tight">{category.title}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${category.title} skills`}>
                  {category.skills.map((skill) => (
                    <li key={skill}>
                      <Chip className="transition-colors hover:border-line-strong hover:text-foreground">{skill}</Chip>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          </li>
        );
      })}
    </ul>
  </Section>
);
