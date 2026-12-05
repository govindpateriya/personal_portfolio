import { profile } from '../data/portfolio';

// Messages are delivered straight to the inbox — no backend, no email app.
//
// - With VITE_WEB3FORMS_KEY set (free at https://web3forms.com), Web3Forms is used.
// - Otherwise FormSubmit is used with no setup. The very first message triggers a
//   one-time "Activate form" email to profile.email; click it and every later
//   message arrives normally.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;
const TIMEOUT_MS = 15000;

export const LIMITS = { name: 80, email: 120, message: 2000, messageMin: 10 };

export const TOPICS = ['Full-time role', 'Freelance project', 'Just saying hi'];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Returns an object of field → error message (empty when valid). */
export const validateContact = ({ name, email, message }) => {
  const errors = {};
  if (!name.trim()) errors.name = 'Please tell me your name.';
  if (!email.trim()) errors.email = 'I need an email address to reply to.';
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'That email address doesn’t look right.';
  if (message.trim().length < LIMITS.messageMin) {
    errors.message = `A little more detail, please (at least ${LIMITS.messageMin} characters).`;
  }
  return errors;
};

const buildRequest = ({ name, email, topic, message }) => {
  // Plain subject and a neutral sender name: using the owner's own name as the
  // sender (from a third-party domain) looks like spoofing to Gmail's filters.
  const subject = `Portfolio message from ${name.trim()}: ${topic || 'New message'}`;
  if (WEB3FORMS_KEY) {
    return {
      url: 'https://api.web3forms.com/submit',
      body: {
        access_key: WEB3FORMS_KEY,
        subject,
        from_name: 'Portfolio Contact Form',
        name: name.trim(),
        email: email.trim(),
        topic,
        message: message.trim(),
      },
    };
  }
  return {
    url: `https://formsubmit.co/ajax/${profile.email}`,
    body: {
      _subject: subject,
      _template: 'table',
      _captcha: 'false',
      _replyto: email.trim(),
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
    },
  };
};

export const sendContactMessage = async (values) => {
  const { url, body } = buildRequest(values);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const data = await response.json().catch(() => ({}));
    // Web3Forms returns success: true, FormSubmit returns success: "true".
    const ok = response.ok && (data.success === true || data.success === 'true');
    if (!ok) throw new Error(data.message || 'The message could not be sent.');
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('The request timed out. Please try again.', { cause: error });
    }
    if (error instanceof TypeError) {
      throw new Error('Network error — check your connection and try again.', { cause: error });
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
};

/** A pre-filled mailto: link — only offered as an escape hatch if sending fails. */
export const buildMailto = ({ name = '', topic = '', message = '' }) => {
  const params = new URLSearchParams({
    subject: `${topic || 'Hello'} — from ${name.trim() || 'your portfolio'}`,
    body: message.trim() ? `${message.trim()}\n\n— ${name.trim()}` : '',
  });
  // URLSearchParams encodes spaces as "+", which mail apps show literally.
  return `mailto:${profile.email}?${params.toString().replace(/\+/g, '%20')}`;
};
