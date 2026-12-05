import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { modKey } from '../lib/actions';
import { btnPrimary, btnSecondary } from '../lib/styles';
import { Container } from './ui';

export const NotFound = () => {
  useEffect(() => {
    const previous = document.title;
    document.title = 'Page not found — Govind Pateriya';
    return () => {
      document.title = previous;
    };
  }, []);

  const path = window.location.pathname;

  return (
    <section aria-labelledby="nf-title" className="relative grid min-h-[100svh] place-items-center overflow-hidden pb-16 pt-32">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[-160px] -z-10 h-[460px] w-[min(760px,100%)] -translate-x-1/2 rounded-full bg-accent/15 blur-[140px]"
      />
      <Container className="flex flex-col items-center text-center">
        <p className="font-serif text-[120px] italic leading-none text-accent-ink sm:text-[180px]">404</p>
        <h1 id="nf-title" className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-5xl">
          This page didn’t make it to production.
        </h1>
        <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
          The link may be old, or the page has moved. Here’s where you can go instead.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="/" className={btnPrimary}>
            Back to home
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a href="/#work" className={btnSecondary}>
            View case studies
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
        <p className="mt-8 max-w-full truncate font-mono text-xs text-subtle">
          GET {path} → 404 · press {modKey} K to search
        </p>
      </Container>
    </section>
  );
};
