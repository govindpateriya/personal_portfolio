import { Copy, Mail, MapPin, Phone } from 'lucide-react';
import { profile } from '../data/portfolio';
import { copyEmail } from '../lib/actions';
import { ContactForm } from './ContactForm';
import { SocialLinks } from './SocialLinks';
import { Container, Reveal } from './ui';

const DetailRow = ({ icon: Icon, children }) => (
  <li className="flex items-center gap-3 text-sm">
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-background text-muted">
      <Icon size={15} aria-hidden="true" />
    </span>
    <span className="flex min-w-0 items-center gap-2">{children}</span>
  </li>
);

export const Contact = () => (
  <section id="contact" aria-labelledby="contact-title" className="pb-12 pt-14 sm:pb-16 sm:pt-20">
    <Container>
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-3xl border border-line bg-card">
          <div aria-hidden="true" className="bg-dots mask-fade-b absolute inset-0 -z-10" />
          <div
            aria-hidden="true"
            className="absolute -top-24 left-0 -z-10 h-72 w-[min(520px,90%)] rounded-full bg-accent/15 blur-[100px] dark:bg-accent/10"
          />

          <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14 lg:p-14">
            {/* Intro + direct details */}
            <div className="flex flex-col">
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-ink">05 — Contact</p>
                {profile.availableForWork && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-leaf/30 bg-leaf/10 px-2.5 py-1 text-xs font-medium text-leaf">
                    <span className="h-1.5 w-1.5 rounded-full bg-leaf" aria-hidden="true" />
                    Open to work
                  </span>
                )}
              </div>
              <h2 id="contact-title" className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Have a project in mind?{' '}
                <span className="font-serif font-normal italic text-accent-ink">Let&apos;s build it together.</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-pretty text-muted">
                I&apos;m currently open to new opportunities. Send a message with the form, or reach me directly — my
                inbox is always open.
              </p>

              <ul className="mt-8 flex flex-col gap-3">
                <DetailRow icon={Mail}>
                  <a href={`mailto:${profile.email}`} className="truncate transition-colors hover:text-accent-ink">
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-subtle transition-colors hover:bg-foreground/[0.06] hover:text-foreground"
                    aria-label="Copy email address"
                    title="Copy email"
                  >
                    <Copy size={13} aria-hidden="true" />
                  </button>
                </DetailRow>
                <DetailRow icon={Phone}>
                  <a href={profile.phoneHref} className="transition-colors hover:text-accent-ink">
                    {profile.phone}
                  </a>
                </DetailRow>
                <DetailRow icon={MapPin}>
                  <span>{profile.location}</span>
                </DetailRow>
              </ul>

              <SocialLinks className="mt-8 lg:mt-auto lg:pt-10" />
            </div>

            {/* Form */}
            <div className="relative rounded-2xl border border-line bg-background/80 p-5 shadow-sm backdrop-blur-sm sm:p-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </Reveal>
    </Container>
  </section>
);
