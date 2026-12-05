import { motion } from 'framer-motion';

export const Container = ({ className = '', children }) => (
  <div className={`mx-auto w-full max-w-[1264px] px-5 sm:px-8 ${className}`}>{children}</div>
);

const REVEAL_TAGS = { div: motion.div, li: motion.li };

/** Fades + slides content in once when it scrolls into view. Use `as="li"` inside lists. */
export const Reveal = ({ as = 'div', className = '', delay = 0, children }) => {
  const Tag = REVEAL_TAGS[as];
  return (
    <Tag
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </Tag>
  );
};

/** "01 —— SELECTED WORK" label above section titles. */
export const Eyebrow = ({ index, children }) => (
  <p className="flex items-center gap-3 font-mono text-[13px] uppercase tracking-[0.16em]">
    <span className="text-accent-ink">{index}</span>
    <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
    <span className="text-muted">{children}</span>
  </p>
);

/** Renders `text`, setting the `accent` phrase in italic serif terracotta. */
export const Accent = ({ text, accent }) => {
  const i = accent ? text.indexOf(accent) : -1;
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <span className="font-serif font-normal italic tracking-normal text-accent-ink">{accent}</span>
      {text.slice(i + accent.length)}
    </>
  );
};

export const SectionHead = ({ id, index, eyebrow, title, accent, description, className = '' }) => (
  <Reveal className={`max-w-[900px] ${className}`}>
    <Eyebrow index={index}>{eyebrow}</Eyebrow>
    <h2
      id={`${id}-title`}
      className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-balance sm:text-5xl lg:text-[56px]"
    >
      <Accent text={title} accent={accent} />
    </h2>
    {description && <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-muted">{description}</p>}
  </Reveal>
);

/** Page section with a numbered eyebrow and title. */
export const Section = ({ id, index, eyebrow, title, accent, description, className = '', children }) => (
  <section id={id} aria-labelledby={`${id}-title`} className={`relative py-16 sm:py-20 ${className}`}>
    <Container>
      <SectionHead
        id={id}
        index={index}
        eyebrow={eyebrow}
        title={title}
        accent={accent}
        description={description}
        className="mb-10 sm:mb-12"
      />
      {children}
    </Container>
  </section>
);

/** Card with a soft accent glow that follows the cursor. */
export const SpotlightCard = ({ as: Tag = 'div', className = '', children, ...props }) => {
  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`);
  };

  return (
    <Tag
      onPointerMove={handlePointerMove}
      className={`spotlight rounded-3xl border border-line bg-card transition-colors duration-300 hover:border-line-strong ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
};

const markLoaded = (e) => {
  e.currentTarget.dataset.loaded = 'true';
};

/**
 * Image that shows a shimmering placeholder until it has loaded, then fades in.
 * `className` sizes/shapes the frame; `imgClassName` styles the image itself.
 */
export const SkeletonImage = ({ className = '', imgClassName = '', alt, ...props }) => (
  <span className={`skeleton relative block overflow-hidden ${className}`}>
    <img
      alt={alt}
      onLoad={markLoaded}
      onError={markLoaded}
      className={`absolute inset-0 h-full w-full opacity-0 transition-opacity duration-500 data-[loaded=true]:opacity-100 ${imgClassName}`}
      {...props}
    />
  </span>
);

/** Brand mark: an open "G" drawn as one stroke, with a terracotta spark. */
export const LogoMark = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={`h-[26px] w-[26px] shrink-0 ${className}`}>
    <path
      d="M17.66 6.34A8 8 0 1 0 20 12h-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="20.2" cy="3.8" r="1.9" className="fill-accent" />
  </svg>
);

/** Full logo: mark + wordmark (sans first name, serif italic surname). */
export const Logo = ({ className = '' }) => (
  <span className={`flex items-center gap-2 ${className}`}>
    <LogoMark className="transition-transform duration-500 group-hover:-rotate-[20deg]" />
    <span className="whitespace-nowrap text-[17px] leading-none tracking-tight">
      <span className="font-semibold">Govind</span>{' '}
      <span className="font-serif text-[19px] italic text-accent-ink">Pateriya</span>
    </span>
  </span>
);
