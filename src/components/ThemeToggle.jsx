import { Moon, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function ThemeToggle() {
  const { theme, toggleTheme } = useApp();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      className="min-h-[44px] min-w-[44px] sm:min-h-[48px] sm:min-w-[48px] rounded-md bg-surface-container border border-outline flex items-center justify-center text-on-surface hover:border-outline-bright transition-colors"
    >
      {theme === 'light' ? <Moon className="w-5 h-5" aria-hidden="true" /> : <Sun className="w-5 h-5" aria-hidden="true" />}
    </button>
  );
}
