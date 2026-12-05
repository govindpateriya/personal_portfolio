import { useSyncExternalStore } from 'react';

const STORAGE_KEY = 'theme';
const root = () => document.documentElement;

const getTheme = () => (root().classList.contains('dark') ? 'dark' : 'light');

// Re-render subscribers whenever the `dark` class on <html> changes.
const subscribe = (callback) => {
  const observer = new MutationObserver(callback);
  observer.observe(root(), { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
};

export const useTheme = () => useSyncExternalStore(subscribe, getTheme, () => 'dark');

const applyTheme = (theme) => {
  root().classList.toggle('dark', theme === 'dark');
  root().style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0c0a09' : '#f6f2ea');
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* storage unavailable (private mode) — theme still applies for this visit */
  }
};

/**
 * Toggle light/dark. When supported, the new theme is revealed with a
 * circular wipe that starts from `origin` (e.g. the toggle button).
 */
export const toggleTheme = (origin) => {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!document.startViewTransition || reduceMotion) {
    applyTheme(next);
    return;
  }

  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? 0;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  const transition = document.startViewTransition(() => applyTheme(next));
  transition.ready
    .then(() => {
      root().animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 550, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    })
    .catch(() => {});
};

// Centre of an element — used as the origin of the theme wipe.
export const centerOf = (element) => {
  if (!element) return undefined;
  const rect = element.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
};
