import { motion } from 'framer-motion';

export const Container = ({ className = '', children }) => (
  <div className={`mx-auto w-full max-w-5xl px-5 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

/** Fades + slides content in once when it scrolls into view. */
export const Reveal = ({ className = '', delay = 0, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.5, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

/** Page section with a numbered eyebrow, title and optional description. */
export const Section = ({ id, index, eyebrow, title, description, className = '', children }) => (
  <section id={id} aria-labelledby={`${id}-title`} className={`relative py-14 sm:py-20 ${className}`}>
    <Container>
      <Reveal className="mb-8 max-w-2xl sm:mb-12">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent-ink">
          {index} — {eyebrow}
        </p>
        <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-base leading-relaxed text-pretty text-muted sm:text-lg">{description}</p>
        )}
      </Reveal>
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
      className={`spotlight rounded-2xl border border-line bg-card transition-colors duration-300 hover:border-line-strong ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
};

export const Chip = ({ className = '', children }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full border border-line bg-background px-2.5 py-1 text-xs text-muted ${className}`}
  >
    {children}
  </span>
);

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
  <svg viewBox="0 0 24 24" aria-hidden="true" className={`h-7 w-7 shrink-0 ${className}`}>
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
    <span className="text-[17px] leading-none tracking-tight">
      <span className="font-semibold">Govind</span>{' '}
      <span className="font-serif text-[19px] italic text-accent-ink">Pateriya</span>
    </span>
  </span>
);
