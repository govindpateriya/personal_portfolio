import { ArrowUpRight, Copy, Mail } from 'lucide-react';
import { profile, socials } from '../data/portfolio';
import { copyEmail } from '../lib/actions';
import { ContactForm } from './ContactForm';
import { GithubIcon, LinkedinIcon } from './icons';
import { Accent, Container, Eyebrow, Reveal } from './ui';

const ICONS = { github: GithubIcon, linkedin: LinkedinIcon };
const shortUrl = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const Row = ({ icon, children }) => (
  <li className="flex min-w-0 items-center gap-3 text-[15px] max-[380px]:gap-2.5 max-[380px]:text-sm">
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line-strong text-muted">{icon}</span>
    {children}
  </li>
);

export const Contact = () => (
  <section id="contact" aria-labelledby="contact-title" className="pb-16 pt-16 sm:pb-24 sm:pt-20">
    <Container>
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[32px] border border-line-strong bg-card">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(140deg,color-mix(in_oklab,var(--accent)_22%,transparent),transparent_55%)]"
          />

          <div className="grid grid-cols-[minmax(0,1fr)] gap-10 p-5 sm:p-10 lg:grid-cols-[minmax(0,1fr)_460px] lg:gap-14 lg:p-14">
            <div className="flex min-w-0 flex-col gap-6 px-1 pt-2 sm:px-0 sm:pt-0">
              <Eyebrow index="07">Contact</Eyebrow>
              <h2
                id="contact-title"
                className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-balance sm:text-5xl"
              >
                Have a product to build?{' '}
                <span className="block">
                  <Accent text="Let’s make it fast." accent="Let’s make it fast." />
                </span>
              </h2>
              <p className="max-w-md text-[17px] leading-relaxed text-pretty text-muted">
                Open to full-time MERN / React roles and freelance projects. I usually reply within 24 hours.
              </p>

              <ul className="mt-2 flex min-w-0 flex-col gap-3">
                <Row icon={<Mail size={15} aria-hidden="true" />}>
                  <a href={`mailto:${profile.email}`} className="truncate transition-colors hover:text-accent-ink">
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full p-1.5 font-mono sm:px-2 sm:py-1 text-xs text-subtle transition-colors hover:bg-foreground/[0.06] hover:text-foreground"
                    aria-label="Copy email address"
                  >
                    <Copy size={12} aria-hidden="true" />
                    <span className="hidden sm:inline">copy</span>
                  </button>
                </Row>
                {socials.map((social) => {
                  const Icon = ICONS[social.icon];
                  return (
                    <Row key={social.name} icon={<Icon className="h-4 w-4" />}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-w-0 items-center gap-1.5 transition-colors hover:text-accent-ink"
                      >
                        <span className="truncate">{shortUrl(social.url)}</span>
                        <ArrowUpRight size={14} aria-hidden="true" className="shrink-0 text-subtle" />
                        <span className="sr-only">({social.name}, opens in a new tab)</span>
                      </a>
                    </Row>
                  );
                })}
              </ul>
            </div>

            <div className="min-w-0 rounded-3xl border border-line bg-background/70 p-4 backdrop-blur-sm sm:p-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </Reveal>
    </Container>
  </section>
);
