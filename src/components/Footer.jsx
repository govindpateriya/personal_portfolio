import { profile, socials } from '../data/portfolio';
import { useLocalTime } from '../hooks/useLocalTime';
import { Container } from './ui';

const LINKS = [
  { name: 'Work', href: '/#work' },
  { name: 'Experience', href: '/#experience' },
  { name: 'Stack', href: '/#stack' },
  { name: 'Résumé', href: profile.resumeUrl, external: true },
  ...socials.map((s) => ({ name: s.name, href: s.url, external: true })),
];

export const Footer = () => {
  const year = new Date().getFullYear();
  const time = useLocalTime(profile.timeZone);

  return (
    <footer className="relative overflow-hidden border-t border-line pb-[env(safe-area-inset-bottom)]">
      <Container className="flex flex-col gap-6 pt-10 sm:pt-14 lg:flex-row lg:items-center lg:justify-between">
        <p className="order-3 text-[13px] text-subtle lg:order-none">
          © {year} {profile.name} — designed &amp; built by me.
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {LINKS.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  {link.name}
                  {link.external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="font-mono text-[13px] tabular-nums text-subtle">
          {time} {profile.timeZoneLabel} · Jaipur
        </p>
      </Container>

      {/* Oversized signature */}
      <p
        aria-hidden="true"
        className="pointer-events-none select-none whitespace-nowrap px-4 pb-20 pt-6 text-center font-serif text-[clamp(2.75rem,12.5vw,11rem)] italic leading-[1.15] text-foreground/[0.06] sm:pb-12"
      >
        {profile.name}
      </p>
    </footer>
  );
};
