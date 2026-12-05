import { profile } from '../data/portfolio';

const TOAST_EVENT = 'app:toast';

/** Show a short message in the global <Toaster />. */
export const toast = (message) => {
  window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: message }));
};

export const onToast = (handler) => {
  const listener = (event) => handler(event.detail);
  window.addEventListener(TOAST_EVENT, listener);
  return () => window.removeEventListener(TOAST_EVENT, listener);
};

export const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(profile.email);
    toast('Email copied to clipboard');
  } catch {
    // Clipboard blocked (e.g. insecure context) — fall back to the mail app.
    window.location.href = `mailto:${profile.email}`;
  }
};

export const openExternal = (url) => {
  window.open(url, '_blank', 'noopener,noreferrer');
};

export const scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (!element) {
    window.location.href = `/#${id}`;
    return;
  }
  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  history.replaceState(null, '', `#${id}`);
};

// "⌘" on Apple devices, "Ctrl" elsewhere — for shortcut hints.
export const modKey =
  typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/i.test(navigator.userAgent) ? '⌘' : 'Ctrl';
