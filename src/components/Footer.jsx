import { ArrowUpRight } from 'lucide-react';
import { navLinks, profile, socials } from '../data/portfolio';
import { useLocalTime } from '../hooks/useLocalTime';
import { modKey } from '../lib/actions';
import { kbd } from '../lib/styles';
import { Container, Logo } from './ui';

const linkClass = 'group inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-foreground';

const ExternalLink = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
    {children}
    <ArrowUpRight
      size={13}
      aria-hidden="true"
      className="text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    />
    <span className="sr-only">(opens in a new tab)</span>
  </a>
);

const Column = ({ title, children }) => (
  <div>
    <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">{title}</p>
    <ul className="flex flex-col gap-2.5">{children}</ul>
  </div>
);

export const Footer = ({ onOpenPalette }) => {
  const year = new Date().getFullYear();
  const time = useLocalTime(profile.timeZone);

  return (
    <footer className="relative overflow-hidden border-t border-line bg-card/50 pb-[env(safe-area-inset-bottom)]">
      <Container className="pt-12 sm:pt-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)]">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <a href="#home" className="group inline-flex items-center gap-2.5" aria-label={`${profile.name} — back to top`}>
              <Logo />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {profile.role} building fast, scalable web products with React, Node.js and MongoDB.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-subtle">
              {profile.availableForWork && (
                <span className="inline-flex items-center gap-1.5 font-medium text-leaf">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-leaf" />
                  </span>
                  Available for work
                </span>
              )}
              <span className="tabular-nums">
                {profile.location} · {time} {profile.timeZoneLabel}
              </span>
            </div>
          </div>

          <nav aria-label="Footer">
            <Column title="Navigate">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className={linkClass}>
                    {link.name}
                  </a>
                </li>
              ))}
            </Column>
          </nav>

          <Column title="Connect">
            <li>
              <a href={`mailto:${profile.email}`} className={linkClass} title={profile.email}>
                Email me
              </a>
            </li>
            {socials.map((social) => (
              <li key={social.name}>
                <ExternalLink href={social.url}>{social.name}</ExternalLink>
              </li>
            ))}
            {profile.resumeUrl && (
              <li>
                <ExternalLink href={profile.resumeUrl}>Resume</ExternalLink>
              </li>
            )}
          </Column>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-line py-6 pr-14 text-xs sm:pr-0 text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. Built with React, Vite &amp; Tailwind CSS.
          </p>
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden items-center gap-2 transition-colors hover:text-foreground sm:inline-flex"
          >
            Press <kbd className={kbd}>{modKey} K</kbd> to navigate anywhere
          </button>
        </div>
      </Container>

      {/* Oversized signature */}
      <p
        aria-hidden="true"
        className="pointer-events-none select-none whitespace-nowrap px-4 pb-20 pt-2 text-center font-serif text-[clamp(2.75rem,12vw,8.5rem)] italic leading-[1.15] text-foreground/[0.07] sm:pb-10"
      >
        {profile.name}
      </p>
    </footer>
  );
};
