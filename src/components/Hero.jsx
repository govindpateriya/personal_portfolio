import { ArrowRight, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import portrait from '../assets/govind.webp';
import { profile } from '../data/portfolio';
import { useLocalTime } from '../hooks/useLocalTime';
import { modKey } from '../lib/actions';
import { btnPrimary, btnSecondary, kbd } from '../lib/styles';
import { Container, SkeletonImage } from './ui';

const EASE = [0.21, 0.47, 0.32, 0.98];
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } } };

const STATUS_METRICS = [
  ['3+', 'yrs shipping'],
  ['10K+', 'users served'],
  ['20+', 'components'],
];

const Portrait = () => (
  <motion.figure
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: EASE }}
    className="relative order-first w-full lg:order-none lg:w-[360px] xl:w-[420px]"
  >
    <div className="relative overflow-hidden rounded-3xl border border-line-strong bg-elevated lg:rounded-[32px]">
      <SkeletonImage
        src={portrait}
        alt={`Portrait of ${profile.name}`}
        width="460"
        height="460"
        fetchPriority="high"
        decoding="async"
        className="aspect-[7/6] w-full sm:aspect-[4/3] lg:aspect-[420/520]"
        imgClassName="object-cover object-[50%_22%]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-background/90" />

      {/* "System status" glass card */}
      <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-line-strong bg-background/75 px-4 py-3.5 backdrop-blur-xl sm:inset-x-5 sm:bottom-5 sm:rounded-[20px] sm:px-5 sm:py-4">
        <div className="mb-3 hidden items-center justify-between font-mono text-xs sm:flex">
          <span className="text-subtle">~/govind status</span>
          <span className="text-leaf">● all systems go</span>
        </div>
        <dl className="grid grid-cols-3">
          {STATUS_METRICS.map(([value, label]) => (
            <div key={label}>
              <dt className="sr-only">{label}</dt>
              <dd className="text-xl font-semibold tracking-tight sm:text-2xl">{value}</dd>
              <dd className="font-mono text-[11px] text-muted sm:font-sans sm:text-xs">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>

    {/* Floating code badge (desktop) */}
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, rotate: 0, x: 10 }}
      animate={{ opacity: 1, rotate: 4, x: 0 }}
      transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
      className="absolute -left-16 top-10 hidden rounded-2xl border border-line-strong bg-card px-4 py-3 font-mono text-xs leading-relaxed shadow-2xl shadow-black/50 lg:block"
    >
      <p className="text-muted">const stack = [</p>
      <p className="text-accent-ink">&nbsp;&nbsp;&apos;Mongo&apos;, &apos;Express&apos;,</p>
      <p className="text-accent-ink">&nbsp;&nbsp;&apos;React&apos;, &apos;Node&apos; ];</p>
    </motion.div>
  </motion.figure>
);

export const Hero = ({ onOpenPalette }) => {
  const time = useLocalTime(profile.timeZone);

  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-24 sm:pt-32 lg:pt-36">
      <div aria-hidden="true" className="bg-dots mask-fade-b absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute -top-32 right-[-10%] -z-10 h-[520px] w-[min(720px,100%)] rounded-full bg-accent/15 blur-[140px] dark:bg-accent/[0.12]"
      />

      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12 xl:gap-16">
          <motion.div initial="hidden" animate="show" variants={stagger} className="min-w-0">
            {profile.availableForWork && (
              <motion.p
                variants={item}
                className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-leaf/30 bg-leaf/10 px-3 py-1.5 font-mono text-xs text-leaf sm:text-[13px]"
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-leaf" />
                </span>
                Available for new projects
                <span aria-hidden="true">·</span>
                Jaipur, IN
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <time className="hidden tabular-nums sm:inline">
                  {time} {profile.timeZoneLabel}
                </time>
              </motion.p>
            )}

            <motion.h1
              id="hero-title"
              variants={item}
              className="mt-6 text-[44px] font-semibold leading-[1.04] tracking-[-0.045em] text-balance sm:text-6xl lg:text-[58px] xl:text-[72px]"
            >
              I build web products <span className="lg:block">
                that{' '}
                <span className="font-serif text-[1.15em] font-normal italic tracking-[-0.01em] text-accent-ink">scale</span>{' '}
                for
              </span>{' '}
              <span className="text-muted lg:block">real users.</span>
            </motion.h1>

            <motion.p variants={item} className="mt-6 max-w-[600px] text-base leading-relaxed text-pretty text-muted sm:text-[19px]">
              {profile.role} with 3+ years shipping production apps for 10,000+ active users. I turn complex requirements
              into fast, accessible interfaces and reliable APIs — React, Next.js, Node.js and MongoDB.
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="/#work" className={`${btnPrimary} group`}>
                View case studies
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <a href={profile.resumeUrl} download="Govind_Pateriya_Resume.pdf" className={btnSecondary}>
                Download résumé
                <Download size={15} aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onOpenPalette}
                className="hidden items-center gap-2 whitespace-nowrap px-2 font-mono text-[13px] text-subtle transition-colors hover:text-foreground sm:inline-flex"
              >
                or press <kbd className={kbd}>{modKey} K</kbd> to explore
              </button>
            </motion.div>
          </motion.div>

          <Portrait />
        </div>
      </Container>
    </section>
  );
};
