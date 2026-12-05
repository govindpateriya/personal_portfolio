import { useRef } from 'react';
import { Moon, Sun } from 'lucide-react';
import { centerOf, toggleTheme, useTheme } from '../lib/theme';
import { iconBtn } from '../lib/styles';

export const ThemeToggle = () => {
  const theme = useTheme();
  const buttonRef = useRef(null);
  const isDark = theme === 'dark';

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={() => toggleTheme(centerOf(buttonRef.current))}
      className={iconBtn}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Light theme' : 'Dark theme'}
    >
      {isDark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
    </button>
  );
};
