import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CircleAlert, CircleCheck, LoaderCircle, RotateCcw, Send } from 'lucide-react';
import { profile } from '../data/portfolio';
import { LIMITS, buildMailto, isDirectSendEnabled, sendContactMessage, validateContact } from '../lib/contact';
import { btnPrimary, btnSecondary } from '../lib/styles';

const EMPTY = { name: '', email: '', subject: '', message: '' };
const FIELD_ORDER = ['name', 'email', 'subject', 'message'];

const inputClass = (hasError) =>
  `w-full rounded-xl border bg-background px-3.5 py-2.5 text-base text-foreground placeholder:text-subtle outline-none transition-[border-color,box-shadow] focus-visible:outline-none focus:border-accent focus:ring-4 focus:ring-accent/15 sm:text-sm ${
    hasError ? 'border-red-500/70' : 'border-line hover:border-line-strong'
  }`;

const Field = ({ id, label, optional, error, hint, children }) => (
  <div>
    <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between gap-2 text-sm font-medium">
      {label}
      {optional && <span className="text-xs font-normal text-subtle">Optional</span>}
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
    className="flex min-h-[420px] flex-col items-center justify-center text-center"
  >
    <span className="grid h-14 w-14 place-items-center rounded-full bg-leaf/15 text-leaf">
      <CircleCheck size={28} aria-hidden="true" />
    </span>
    {sent.viaEmailApp ? (
      <>
        <h3 className="mt-5 text-xl font-semibold tracking-tight">Your email app should be open</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
          Your message is ready to send there. If nothing opened, email me directly at{' '}
          <a href={`mailto:${profile.email}`} className="font-medium text-foreground underline underline-offset-4">
            {profile.email}
          </a>
          .
        </p>
      </>
    ) : (
      <>
        <h3 className="mt-5 text-xl font-semibold tracking-tight">Thanks, {sent.name}! Message sent.</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
          I&apos;ll get back to you at <span className="font-medium text-foreground">{sent.email}</span> as soon as I can.
        </p>
      </>
    )}
    <button type="button" onClick={onReset} className={`${btnSecondary} mt-7`}>
      <RotateCcw size={15} aria-hidden="true" />
      Send another message
    </button>
  </motion.div>
);

export const ContactForm = () => {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | error
  const [serverError, setServerError] = useState('');
  const [sent, setSent] = useState(null);
  const formRef = useRef(null);
  const honeypotRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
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

    // Bots fill hidden fields; pretend success and drop the submission.
    if (honeypotRef.current?.value) {
      setSent({ name: values.name.trim(), email: values.email.trim() });
      setValues(EMPTY);
      return;
    }

    if (!isDirectSendEnabled) {
      window.location.href = buildMailto(values);
      setSent({ viaEmailApp: true });
      return;
    }

    setStatus('sending');
    setServerError('');
    try {
      await sendContactMessage(values);
      setSent({ name: values.name.trim(), email: values.email.trim() });
      setValues(EMPTY);
      setStatus('idle');
    } catch (error) {
      setServerError(error.message);
      setStatus('error');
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
          noValidate
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          aria-label="Contact form"
          className="flex flex-col gap-5"
        >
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

          <Field id="contact-subject" label="Subject" optional>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              maxLength={LIMITS.subject}
              value={values.subject}
              onChange={handleChange}
              placeholder="Job opportunity, project, collaboration…"
              className={inputClass(false)}
            />
          </Field>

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
              className={`${inputClass(errors.message)} resize-y min-h-32`}
            />
          </Field>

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
                  {serverError}{' '}
                  <a href={buildMailto(values)} className="font-medium underline underline-offset-4">
                    Send it by email instead
                  </a>
                  .
                </span>
              </p>
            )}
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-subtle">
              {isDirectSendEnabled ? 'Goes straight to my inbox.' : 'Opens your email app with the message ready.'}
            </p>
            <button type="submit" disabled={sending} className={`${btnPrimary} sm:min-w-40`} aria-busy={sending}>
              {sending ? (
                <>
                  <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />
                  Sending…
                </>
              ) : (
                <>
                  Send message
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
