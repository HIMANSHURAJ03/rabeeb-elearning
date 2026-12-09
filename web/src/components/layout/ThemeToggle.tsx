import { useEffect } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { ThemeMode, useAppStore } from '../../store/useAppStore';
import { Button } from '../ui/Button';

export function ThemeToggle() {
  const { theme, setTheme } = useAppStore();

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const isDark =
        theme === 'dark' || (theme === 'system' && media.matches);
      root.classList.toggle('dark', isDark);
    };

    applyTheme();
    media.addEventListener('change', applyTheme);
    return () => media.removeEventListener('change', applyTheme);
  }, [theme]);

  const cycleTheme = () => {
    const order: ThemeMode[] = ['light', 'dark', 'system'];
    const next = order[(order.indexOf(theme) + 1) % order.length];
    setTheme(next);
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={cycleTheme}
      aria-label={`Theme: ${theme}. Click to switch.`}
      className="gap-1.5"
    >
      {theme === 'light' && <Sun className="h-4 w-4" />}
      {theme === 'dark' && <Moon className="h-4 w-4" />}
      {theme === 'system' && <Monitor className="h-4 w-4" />}
      <span className="capitalize hidden sm:inline">{theme}</span>
    </Button>
  );
}
