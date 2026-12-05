import { useEffect, useRef } from 'react';
import { ArrowRight, Clock, FileText, MapPin } from 'lucide-react';
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import portrait from '../assets/govind.webp';
import { profile, stats } from '../data/portfolio';
import { useLocalTime } from '../hooks/useLocalTime';
import { modKey } from '../lib/actions';
import { btnPrimary, btnSecondary, kbd } from '../lib/styles';
import { Container, SkeletonImage } from './ui';

const EASE = [0.21, 0.47, 0.32, 0.98];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

/* Animated stat counter — runs on a motion value, so no React re-render per frame */
const Counter = ({ value, suffix, label }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const count = useMotionValue(0);
  const text = useTransform(count, (v) => Math.round(v).toLocaleString('en-US'));

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      count.set(value);
      return;
    }
    const controls = animate(count, value, { duration: 1.6, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [inView, reduceMotion, value, count]);

  return (
    <div ref={ref} className="px-3 py-5 sm:px-6 sm:py-6">
      <p className="whitespace-nowrap text-2xl font-semibold tracking-tight tabular-nums sm:text-4xl">
        <motion.span aria-hidden="true">{text}</motion.span>
        <span aria-hidden="true">{suffix}</span>
        <span className="sr-only">
          {value}
          {suffix}
        </span>
      </p>
      <p className="mt-1 text-xs text-muted sm:text-sm">{label}</p>
    </div>
  );
};

/* Portrait card with floating detail badges on large screens */
const Portrait = () => (
  <motion.figure
    initial={{ opacity: 0, y: 20, rotate: 0 }}
    animate={{ opacity: 1, y: 0, rotate: 2 }}
    transition={{ duration: 0.8, ease: EASE }}
    whileHover={{ rotate: 0 }}
    className="relative order-first w-36 sm:w-44 lg:order-none lg:w-[340px]"
  >
    <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-[2.25rem] bg-accent/20 blur-2xl" />
    <div className="overflow-hidden rounded-3xl border border-line bg-card p-1.5 shadow-2xl shadow-black/15">
      <SkeletonImage
        src={portrait}
        alt={`Portrait of ${profile.name}`}
        width="460"
        height="460"
        fetchPriority="high"
        decoding="async"
        className="aspect-square w-full rounded-[1.25rem] lg:aspect-[4/5]"
        imgClassName="object-cover object-[50%_25%]"
      />
    </div>

    {/* Floating badges (desktop only) */}
    {profile.availableForWork && (
      <div className="absolute -left-10 bottom-12 hidden -rotate-2 items-center gap-2 rounded-full border border-line bg-elevated/95 px-3.5 py-2 text-sm shadow-lg backdrop-blur lg:flex">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-leaf" />
        </span>
        Open to work
      </div>
    )}
    <div className="absolute -right-8 top-10 hidden -rotate-3 rounded-2xl border border-line bg-elevated/95 px-4 py-3 shadow-lg backdrop-blur lg:block">
      <p className="font-serif text-3xl italic leading-none text-accent-ink">3+</p>
      <p className="mt-1 text-xs text-muted">years shipping</p>
    </div>
  </motion.figure>
);

export const Hero = ({ onOpenPalette }) => {
  const time = useLocalTime(profile.timeZone);

  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      {/* Background: dotted grid + warm glow */}
      <div aria-hidden="true" className="bg-dots mask-fade-b absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute right-0 top-[-140px] -z-10 h-[420px] w-[min(640px,100%)] rounded-full bg-accent/15 blur-[120px] dark:bg-accent/10"
      />

      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          <motion.div initial="hidden" animate="show" variants={stagger} className="min-w-0">
            {/* Status row */}
            <motion.div variants={item} className="flex flex-wrap items-center gap-x-4 gap-y-3 text-sm text-muted">
              {profile.availableForWork && (
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-foreground lg:hidden">
                  <span className="h-2 w-2 rounded-full bg-leaf" aria-hidden="true" />
                  Available for work
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} aria-hidden="true" />
                {profile.location}
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Clock size={14} aria-hidden="true" />
                {time} {profile.timeZoneLabel}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              id="hero-title"
              variants={item}
              className="mt-7 text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.04em] text-balance sm:text-6xl lg:text-[3.6rem]"
            >
              <span className="sr-only">
                {profile.name}, {profile.role}.{' '}
              </span>
              {profile.headline[0]}{' '}
              <span className="font-serif font-normal italic tracking-[-0.02em] text-accent-ink">
                {profile.headline[1]}
              </span>
            </motion.h1>

            <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted sm:text-lg">
              Hi, I&apos;m <span className="font-medium text-foreground">{profile.name}</span>, a {profile.summary}
            </motion.p>

            {/* Calls to action */}
            <motion.div variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#projects" className={`${btnPrimary} group`}>
                View my work
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
                <FileText size={16} aria-hidden="true" />
                Resume
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <button
                type="button"
                onClick={onOpenPalette}
                className="hidden items-center gap-2 px-2 text-sm text-subtle transition-colors hover:text-foreground sm:inline-flex"
              >
                or press <kbd className={kbd}>{modKey} K</kbd>
              </button>
            </motion.div>
          </motion.div>

          <Portrait />
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.5, ease: EASE }}
          className="mt-14 grid max-w-2xl grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-card/70 backdrop-blur-sm sm:mt-16"
        >
          {stats.map((stat) => (
            <Counter key={stat.label} {...stat} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
};
