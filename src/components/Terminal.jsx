import { useEffect, useRef, useState } from 'react';
import { experiences, navLinks, profile, projects, skillCategories, socials } from '../data/portfolio';
import { copyEmail, openExternal, scrollToSection } from '../lib/actions';
import { toggleTheme } from '../lib/theme';

const PROMPT_USER = 'guest@govind';
const SECTIONS = navLinks.map((link) => link.id);

const HELP = [
  ['whoami', 'who I am'],
  ['about', 'a short summary'],
  ['experience', 'where I have worked'],
  ['projects', 'things I have built'],
  ['skills', 'my tech stack'],
  ['contact', 'how to reach me'],
  ['email', 'copy my email address'],
  ['resume', 'open my resume'],
  ['github / linkedin', 'open my profiles'],
  ['cd <section>', `jump to a section (${SECTIONS.join(', ')})`],
  ['theme', 'toggle light / dark'],
  ['clear', 'clear the terminal'],
];

const COMMAND_NAMES = [
  'help', 'whoami', 'about', 'experience', 'projects', 'skills', 'contact', 'email',
  'resume', 'github', 'linkedin', 'cd', 'theme', 'date', 'ls', 'echo', 'clear', 'sudo',
];

const out = (text, kind = 'out') => ({ kind, text });

/** Turn a command into output lines and an optional side effect. */
const respond = (input) => {
  const [command, ...args] = input.split(/\s+/);
  const arg = args.join(' ');
  const social = (icon) => socials.find((s) => s.icon === icon);

  switch (command.toLowerCase()) {
    case 'help':
      return { lines: [out('Available commands:', 'muted'), ...HELP.map(([cmd, desc]) => out(`  ${cmd.padEnd(18)} ${desc}`))] };
    case 'whoami':
      return {
        lines: [out(`${profile.name} — ${profile.role}`, 'accent'), out(`${profile.location} · 3+ years building production web apps`)],
      };
    case 'about':
      return { lines: [out(profile.summary)] };
    case 'experience':
      return {
        lines: experiences.flatMap((exp) => [
          out(`▸ ${exp.role} @ ${exp.company}`, 'accent'),
          out(`  ${exp.duration} · ${exp.location}`, 'muted'),
        ]),
      };
    case 'projects':
    case 'ls':
      if (command.toLowerCase() === 'ls' && arg !== 'projects') {
        return { lines: [out(SECTIONS.map((s) => `${s}/`).join('  '))] };
      }
      return {
        lines: projects.flatMap((p) => [
          out(`▸ ${p.name}`, 'accent'),
          out(`  ${p.stack.join(' · ')}${p.live ? ` — ${new URL(p.live).hostname}` : ' — private'}`, 'muted'),
        ]),
      };
    case 'skills':
      return { lines: skillCategories.map((c) => out(`${c.title.padEnd(18)} ${c.skills.join(', ')}`)) };
    case 'contact':
      return {
        lines: [
          out(`email     ${profile.email}`),
          out(`phone     ${profile.phone}`),
          ...socials.map((s) => out(`${s.name.toLowerCase().padEnd(9)} ${s.url.replace(/^https?:\/\/(www\.)?/, '')}`)),
          out("Tip: type 'email' to copy my address.", 'muted'),
        ],
      };
    case 'email':
      return { lines: [out('Copying email to clipboard…', 'muted')], action: copyEmail };
    case 'resume':
      return { lines: [out('Opening resume in a new tab…', 'muted')], action: () => openExternal(profile.resumeUrl) };
    case 'github':
    case 'linkedin': {
      const link = social(command.toLowerCase());
      return { lines: [out(`Opening ${link.name}…`, 'muted')], action: () => openExternal(link.url) };
    }
    case 'cd':
    case 'goto': {
      const target = arg.replace(/^~?\/?/, '').replace(/\/$/, '').toLowerCase();
      if (!target || target === '~' || target === 'home') {
        return { lines: [out('→ home', 'muted')], action: () => scrollToSection('home') };
      }
      if (SECTIONS.includes(target)) {
        return { lines: [out(`→ ${target}`, 'muted')], action: () => scrollToSection(target) };
      }
      return { lines: [out(`cd: no such section: ${arg}. Try: ${SECTIONS.join(', ')}`, 'error')] };
    }
    case 'theme':
      return { lines: [out('Theme toggled.', 'muted')], action: () => toggleTheme() };
    case 'date':
      return {
        lines: [out(`${new Date().toLocaleString('en-US', { timeZone: profile.timeZone, dateStyle: 'full', timeStyle: 'short' })} (${profile.timeZoneLabel})`)],
      };
    case 'echo':
      return { lines: [out(arg)] };
    case 'sudo':
      if (/hire/i.test(arg)) {
        return {
          lines: [
            out('[sudo] permission granted ✓', 'accent'),
            out("Excellent decision. Let's talk — type 'email' to copy my address."),
          ],
        };
      }
      return { lines: [out('Nice try. Maybe: sudo hire-me', 'muted')] };
    default:
      return { lines: [out(`command not found: ${command}. Type 'help' for a list of commands.`, 'error')] };
  }
};

let lineId = 0;
const withIds = (lines) => lines.map((line) => ({ ...line, id: lineId++ }));

const INITIAL_LOG = withIds([
  out("Welcome! This terminal works — type 'help' to see what it can do.", 'muted'),
  out('whoami', 'command'),
  ...respond('whoami').lines,
]);

const QUICK_COMMANDS = ['help', 'projects', 'skills', 'contact', 'sudo hire-me'];

const LINE_STYLES = {
  command: 'text-zinc-100',
  out: 'text-zinc-300',
  muted: 'text-zinc-500',
  accent: 'text-orange-300',
  error: 'text-red-400',
};

const Prompt = () => (
  <span className="shrink-0 select-none">
    <span className="text-orange-300">{PROMPT_USER}</span>
    <span className="text-zinc-500">:~$</span>
  </span>
);

export const Terminal = () => {
  const [log, setLog] = useState(INITIAL_LOG);
  const [input, setInput] = useState('');
  const historyRef = useRef([]);
  const historyIndexRef = useRef(0);
  const inputRef = useRef(null);
  const logRef = useRef(null);

  // Keep the newest output in view (scrolls the log box, never the page).
  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [log]);

  const run = (raw) => {
    const value = raw.trim();
    if (value) historyRef.current.push(value);
    historyIndexRef.current = historyRef.current.length;

    if (value.toLowerCase() === 'clear') {
      setLog([]);
      return;
    }
    const { lines, action } = value ? respond(value) : { lines: [] };
    setLog((prev) => [...prev, ...withIds([out(value, 'command'), ...lines])].slice(-150));
    action?.();
  };

  const handleKeyDown = (e) => {
    const history = historyRef.current;
    if (e.key === 'Enter') {
      e.preventDefault();
      run(input);
      setInput('');
    } else if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault();
      historyIndexRef.current = Math.max(0, historyIndexRef.current - 1);
      setInput(history[historyIndexRef.current]);
    } else if (e.key === 'ArrowDown' && history.length) {
      e.preventDefault();
      historyIndexRef.current = Math.min(history.length, historyIndexRef.current + 1);
      setInput(history[historyIndexRef.current] ?? '');
    } else if (e.key === 'Tab' && input.trim()) {
      // Autocomplete the command name; an empty prompt lets Tab move focus as usual.
      const matches = COMMAND_NAMES.filter((name) => name.startsWith(input.trim().toLowerCase()));
      if (matches.length === 1) {
        e.preventDefault();
        setInput(`${matches[0]} `);
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setLog([]);
    }
  };

  // Clicking the output focuses the prompt (mouse only, so phones don't pop the keyboard).
  const focusPrompt = (e) => {
    if (e.pointerType !== 'mouse' || window.getSelection()?.toString()) return;
    inputRef.current?.focus({ preventScroll: true });
  };

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-[#16120e] font-mono text-[13px] shadow-xl shadow-black/5 dark:shadow-none">
      {/* Title bar */}
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <p className="flex-1 truncate text-center text-xs text-zinc-500">{PROMPT_USER} — zsh</p>
        <span className="w-[52px]" aria-hidden="true" />
      </div>

      {/* Output */}
      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
        onPointerUp={focusPrompt}
        className="no-scrollbar h-64 overflow-y-auto px-4 pt-4 leading-relaxed sm:h-72 lg:h-0 lg:min-h-[18rem] lg:flex-1"
      >
        {log.map((line) =>
          line.kind === 'command' ? (
            <p key={line.id} className="flex gap-2 whitespace-pre-wrap break-words">
              <Prompt />
              <span className={LINE_STYLES.command}>{line.text}</span>
            </p>
          ) : (
            <p key={line.id} className={`whitespace-pre-wrap break-words ${LINE_STYLES[line.kind]}`}>
              {line.text}
            </p>
          )
        )}

        {/* Prompt */}
        <div className="flex items-center gap-2 pb-4">
          <Prompt />
          <label htmlFor="terminal-input" className="sr-only">
            Terminal command
          </label>
          <input
            id="terminal-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            placeholder="type 'help'"
            className="min-w-0 flex-1 bg-transparent text-base text-zinc-100 caret-orange-300 outline-none placeholder:text-zinc-600 sm:text-[13px]"
          />
        </div>
      </div>

      {/* Quick commands — handy on touch devices */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto border-t border-white/10 px-4 py-3">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => run(cmd)}
            className="shrink-0 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-400 transition-colors hover:border-orange-300/40 hover:text-orange-200"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
};
