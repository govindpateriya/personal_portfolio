import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Copy, CornerDownLeft, Download, FileText, Hash, Mail, MessageSquare, Moon, Search } from 'lucide-react';
import { navLinks, profile, projects, socials } from '../data/portfolio';
import { copyEmail, openExternal, scrollToSection } from '../lib/actions';
import { toggleTheme } from '../lib/theme';
import { kbd } from '../lib/styles';
import { GithubIcon, LinkedinIcon } from './icons';

const SOCIAL_ICONS = { github: GithubIcon, linkedin: LinkedinIcon };
const GROUPS = ['Projects', 'Navigate', 'Actions', 'Links'];

const COMMANDS = [
  ...projects.map((project) => ({
    id: `project-${project.slug}`,
    group: 'Projects',
    label: project.shortName,
    hint: project.tag,
    keywords: `${project.stack.join(' ')} case study`,
    icon: Hash,
    run: () => scrollToSection(`work-${project.slug}`),
  })),
  { id: 'home', group: 'Navigate', label: 'Home', keywords: 'top start', icon: Hash, run: () => scrollToSection('home') },
  ...navLinks.map((link) => ({
    id: `nav-${link.id}`,
    group: 'Navigate',
    label: link.name,
    icon: Hash,
    run: () => scrollToSection(link.id),
  })),
  {
    id: 'write-message',
    group: 'Actions',
    label: 'Send me a message',
    keywords: 'contact form hire',
    icon: MessageSquare,
    run: () => {
      scrollToSection('contact');
      setTimeout(() => document.getElementById('contact-name')?.focus({ preventScroll: true }), 700);
    },
  },
  { id: 'copy-email', group: 'Actions', label: 'Copy email address', hint: profile.email, icon: Copy, run: copyEmail },
  {
    id: 'send-email',
    group: 'Actions',
    label: 'Send an email',
    keywords: 'contact mail',
    icon: Mail,
    run: () => {
      window.location.href = `mailto:${profile.email}`;
    },
  },
  {
    id: 'theme',
    group: 'Actions',
    label: 'Toggle light / dark theme',
    keywords: 'dark light mode appearance',
    icon: Moon,
    run: () => toggleTheme(),
  },
  {
    id: 'resume',
    group: 'Links',
    label: 'View resume',
    keywords: 'cv pdf open',
    icon: FileText,
    external: true,
    run: () => openExternal(profile.resumeUrl),
  },
  {
    id: 'resume-download',
    group: 'Links',
    label: 'Download resume (PDF)',
    keywords: 'cv pdf save',
    icon: Download,
    run: () => {
      const link = document.createElement('a');
      link.href = profile.resumeUrl;
      link.download = 'Govind_Pateriya_Resume.pdf';
      link.click();
    },
  },
  ...socials.map((social) => ({
    id: `social-${social.icon}`,
    group: 'Links',
    label: social.name,
    icon: SOCIAL_ICONS[social.icon],
    external: true,
    run: () => openExternal(social.url),
  })),
];

const PaletteDialog = ({ onClose }) => {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matches = q
      ? COMMANDS.filter((cmd) => `${cmd.label} ${cmd.keywords ?? ''} ${cmd.group}`.toLowerCase().includes(q))
      : COMMANDS;
    return GROUPS.flatMap((group) => matches.filter((cmd) => cmd.group === group));
  }, [query]);

  const activeIndex = results.length ? Math.min(active, results.length - 1) : -1;

  // Focus the input, lock page scroll, and restore focus when closed.
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, []);

  // Keep the highlighted option visible while arrowing through the list.
  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  const execute = (cmd) => {
    onClose();
    requestAnimationFrame(() => cmd.run());
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown' && results.length) {
      e.preventDefault();
      setActive((activeIndex + 1) % results.length);
    } else if (e.key === 'ArrowUp' && results.length) {
      e.preventDefault();
      setActive((activeIndex - 1 + results.length) % results.length);
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault();
      execute(results[activeIndex]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'Tab') {
      e.preventDefault(); // keep focus inside the dialog
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center p-4 pt-[10vh] sm:pt-[16vh]">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        onClick={onClose}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        initial={{ opacity: 0, scale: 0.97, y: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: -4 }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-elevated shadow-2xl shadow-black/20"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search size={16} className="shrink-0 text-subtle" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={handleKeyDown}
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-autocomplete="list"
            aria-activedescendant={activeIndex >= 0 ? `palette-${results[activeIndex].id}` : undefined}
            aria-label="Search commands"
            placeholder="Type a command or search…"
            autoComplete="off"
            spellCheck={false}
            className="h-14 min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-subtle sm:text-sm"
          />
          <button type="button" onClick={onClose} className={`${kbd} hover:text-foreground`} aria-label="Close command menu">
            ESC
          </button>
        </div>

        <ul
          id="palette-list"
          ref={listRef}
          role="listbox"
          aria-label="Commands"
          className="no-scrollbar max-h-[min(60vh,380px)] overflow-y-auto p-2"
        >
          {results.length === 0 && (
            <li role="presentation" className="px-3 py-10 text-center text-sm text-subtle">
              No results for “{query}”
            </li>
          )}
          {results.map((cmd, i) => {
            const Icon = cmd.icon;
            const isActive = i === activeIndex;
            const showGroup = i === 0 || results[i - 1].group !== cmd.group;
            return (
              <Fragment key={cmd.id}>
                {showGroup && (
                  <li role="presentation" className="px-3 pb-1.5 pt-3 text-[11px] font-medium uppercase tracking-wider text-subtle">
                    {cmd.group}
                  </li>
                )}
                <li
                  id={`palette-${cmd.id}`}
                  role="option"
                  aria-selected={isActive}
                  data-active={isActive}
                  onPointerMove={() => setActive(i)}
                  onClick={() => execute(cmd)}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                    isActive ? 'bg-foreground/[0.06] text-foreground' : 'text-muted'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 flex-1 truncate">{cmd.label}</span>
                  {cmd.hint && <span className="hidden truncate text-xs text-subtle sm:inline">{cmd.hint}</span>}
                  {cmd.external && <ArrowUpRight size={14} className="shrink-0 text-subtle" aria-hidden="true" />}
                  {isActive && <CornerDownLeft size={14} className="shrink-0 text-subtle" aria-hidden="true" />}
                </li>
              </Fragment>
            );
          })}
        </ul>

        <div className="hidden items-center justify-between border-t border-line px-4 py-2.5 text-[11px] text-subtle sm:flex">
          <span className="flex items-center gap-2">
            <kbd className={kbd}>↑</kbd>
            <kbd className={kbd}>↓</kbd> navigate
            <kbd className={kbd}>↵</kbd> select
          </span>
          <span>{profile.name}</span>
        </div>
      </motion.div>
    </div>
  );
};

export const CommandPalette = ({ open, onClose }) => (
  <AnimatePresence>{open && <PaletteDialog key="palette" onClose={onClose} />}</AnimatePresence>
);
