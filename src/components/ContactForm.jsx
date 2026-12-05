import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CircleAlert, CircleCheck, LoaderCircle, RotateCcw, Send } from 'lucide-react';
import { profile } from '../data/portfolio';
import { LIMITS, TOPICS, buildMailto, sendContactMessage, validateContact } from '../lib/contact';
import { modKey } from '../lib/actions';
import { btnPrimary, btnSecondary, kbd } from '../lib/styles';

const DRAFT_KEY = 'contact-draft';
const EMPTY = { name: '', email: '', topic: TOPICS[0], message: '' };
const FIELD_ORDER = ['name', 'email', 'message'];

// Restore an unsent draft so a refresh or accidental close never loses a message.
const loadDraft = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
    return saved && typeof saved === 'object' ? { ...EMPTY, ...saved } : EMPTY;
  } catch {
    return EMPTY;
  }
};

const inputClass = (hasError) =>
  `w-full rounded-xl border bg-background px-3.5 py-2.5 text-base text-foreground placeholder:text-subtle outline-none transition-[border-color,box-shadow] focus-visible:outline-none focus:border-accent focus:ring-4 focus:ring-accent/15 sm:text-sm ${
    hasError ? 'border-red-500/70' : 'border-line hover:border-line-strong'
  }`;

const Field = ({ id, label, error, hint, children }) => (
  <div>
    <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between gap-2 text-sm font-medium">
      {label}
      {hint && <span className="text-xs font-normal tabular-nums text-subtle">{hint}</span>}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
        <CircleAlert size={13} aria-hidden="true" />
        {error}
      </p>
    )}
  </div>
);

const Success = ({ sent, onReset }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0 }}
    role="status"
    className="flex min-h-[420px] flex-col items-center justify-center text-center"
  >
    <motion.span
      initial={{ scale: 0.6 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
      className="grid h-14 w-14 place-items-center rounded-full bg-leaf/15 text-leaf"
    >
      <CircleCheck size={28} aria-hidden="true" />
    </motion.span>
    <h3 className="mt-5 text-xl font-semibold tracking-tight">Message sent. Thanks, {sent.name}!</h3>
    <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
      I usually reply within 24 hours. Keep an eye on{' '}
      <span className="font-medium text-foreground">{sent.email}</span>.
    </p>
    <button type="button" onClick={onReset} className={`${btnSecondary} mt-7`}>
      <RotateCcw size={15} aria-hidden="true" />
      Send another message
    </button>
  </motion.div>
);

export const ContactForm = () => {
  const [values, setValues] = useState(loadDraft);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | error
  const [serverError, setServerError] = useState('');
  const [sent, setSent] = useState(null);
  const formRef = useRef(null);
  const honeypotRef = useRef(null);

  // Keep the draft in sync while typing (cleared once the message is sent).
  useEffect(() => {
    try {
      const hasContent = values.name || values.email || values.message;
      if (hasContent) localStorage.setItem(DRAFT_KEY, JSON.stringify(values));
      else localStorage.removeItem(DRAFT_KEY);
    } catch {
      /* storage unavailable — drafts just aren't saved */
    }
  }, [values]);

  const update = (name, value) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (status === 'error') setStatus('idle');
    // Once a field has shown an error, re-check it live so the message clears as soon as it's fixed.
    if (errors[name]) {
      const fresh = validateContact(next);
      setErrors((prev) => {
        const updated = { ...prev };
        if (fresh[name]) updated[name] = fresh[name];
        else delete updated[name];
        return updated;
      });
    }
  };

  const handleChange = (e) => update(e.target.name, e.target.value);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    const found = validateContact(values);
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((field) => found[field]);
    if (firstInvalid) {
      formRef.current?.elements[firstInvalid]?.focus();
      return;
    }

    const who = { name: values.name.trim(), email: values.email.trim() };
    const finish = () => {
      setSent(who);
      setValues(EMPTY);
      setStatus('idle');
    };

    // Bots fill hidden fields; pretend success and drop the submission.
    if (honeypotRef.current?.value) return finish();

    setStatus('sending');
    setServerError('');
    try {
      await sendContactMessage(values);
      finish();
    } catch (error) {
      setServerError(error.message);
      setStatus('error');
    }
  };

  // ⌘/Ctrl + Enter sends from anywhere in the form.
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      formRef.current?.requestSubmit();
    }
  };

  const reset = () => {
    setSent(null);
    setStatus('idle');
    setServerError('');
  };

  const describedBy = (field) => (errors[field] ? `contact-${field}-error` : undefined);
  const sending = status === 'sending';

  return (
    <AnimatePresence mode="wait" initial={false}>
      {sent ? (
        <Success key="success" sent={sent} onReset={reset} />
      ) : (
        <motion.form
          key="form"
          ref={formRef}
          onSubmit={handleSubmit}
          onKeyDown={handleKeyDown}
          noValidate
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          aria-label="Contact form"
          aria-busy={sending}
          className="flex flex-col gap-5"
        >
          <fieldset disabled={sending} className="contents">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="contact-name" label="Name" error={errors.name}>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={LIMITS.name}
                  value={values.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={describedBy('name')}
                  placeholder="Your name"
                  className={inputClass(errors.name)}
                />
              </Field>
              <Field id="contact-email" label="Email" error={errors.email}>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  maxLength={LIMITS.email}
                  value={values.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={describedBy('email')}
                  placeholder="you@company.com"
                  className={inputClass(errors.email)}
                />
              </Field>
            </div>

            <div role="radiogroup" aria-label="What is this about?" className="flex flex-wrap gap-2">
              {TOPICS.map((topic) => {
                const active = values.topic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => update('topic', topic)}
                    className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                      active
                        ? 'border-accent/60 bg-accent/10 text-accent-ink'
                        : 'border-line text-muted hover:border-line-strong hover:text-foreground'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>

            <Field
              id="contact-message"
              label="Message"
              error={errors.message}
              hint={`${values.message.length}/${LIMITS.message}`}
            >
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                maxLength={LIMITS.message}
                value={values.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={describedBy('message')}
                placeholder="Tell me a bit about the role or project…"
                className={`${inputClass(errors.message)} min-h-32 resize-y`}
              />
            </Field>
          </fieldset>

          {/* Honeypot — hidden from people, tempting for bots */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="contact-website">Website</label>
            <input id="contact-website" ref={honeypotRef} name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <div role="alert" aria-live="assertive">
            {status === 'error' && (
              <p className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/[0.06] px-3.5 py-3 text-sm text-red-700 dark:text-red-300">
                <CircleAlert size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  {serverError} Your message is saved here — try again, or{' '}
                  <a href={buildMailto(values)} className="font-medium underline underline-offset-4">
                    email it to {profile.email}
                  </a>
                  .
                </span>
              </p>
            )}
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-subtle">
              Goes straight to my inbox · reply within 24h
              <span className="hidden sm:inline">
                {' '}· <kbd className={kbd}>{modKey}</kbd> <kbd className={kbd}>Enter</kbd> to send
              </span>
            </p>
            <button type="submit" disabled={sending} className={`${btnPrimary} sm:min-w-40`}>
              {sending ? (
                <>
                  <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />
                  Sending…
                </>
              ) : (
                <>
                  {status === 'error' ? 'Try again' : 'Send message'}
                  <Send size={15} aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
};
