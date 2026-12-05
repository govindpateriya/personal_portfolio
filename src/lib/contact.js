import { profile } from '../data/portfolio';

// Web3Forms delivers form submissions to your inbox without a backend.
// The access key is designed to be public (it can only send mail *to you*).
// Get one free at https://web3forms.com and put it in `.env.local`:
//   VITE_WEB3FORMS_KEY=your-access-key
const ENDPOINT = 'https://api.web3forms.com/submit';
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;
const TIMEOUT_MS = 15000;

/** When false, the form falls back to opening the visitor's email app. */
export const isDirectSendEnabled = Boolean(ACCESS_KEY);

export const LIMITS = { name: 80, email: 120, subject: 120, message: 2000, messageMin: 10 };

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

export const sendContactMessage = async ({ name, email, subject, message }) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        subject: subject.trim() || `New portfolio message from ${name.trim()}`,
        from_name: `${profile.name} — Portfolio`,
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      }),
      signal: controller.signal,
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.success) {
      throw new Error(data.message || 'The message could not be sent.');
    }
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

/** A pre-filled mailto: link — used as the fallback and as an escape hatch on errors. */
export const buildMailto = ({ name = '', subject = '', message = '' }) => {
  const params = new URLSearchParams({
    subject: subject.trim() || `Hello from ${name.trim() || 'your portfolio'}`,
    body: message.trim() ? `${message.trim()}\n\n— ${name.trim()}` : '',
  });
  // URLSearchParams encodes spaces as "+", which mail apps show literally.
  return `mailto:${profile.email}?${params.toString().replace(/\+/g, '%20')}`;
};
