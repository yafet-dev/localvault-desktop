import React from 'react';
import { motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../theme/ThemeContext';
import { cn } from '../lib/utils';

export const ThemeToggle: React.FC<{
  className?: string;
  variant?: 'default' | 'floating';
}> = ({ className, variant = 'default' }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.94 }}
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className={cn(
        'relative inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl border transition-colors duration-300',
        'border-[var(--lv-border)] bg-[var(--lv-surface)] text-[var(--lv-text-secondary)]',
        'hover:border-[var(--lv-accent)]/35 hover:text-[var(--lv-accent)] hover:shadow-[0_0_24px_var(--lv-accent-glow)]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lv-ring)]',
        variant === 'floating' && 'shadow-lg shadow-black/10 dark:shadow-black/40',
        className,
      )}
    >
      <motion.span
        className="absolute inset-0 flex items-center justify-center"
        initial={false}
        animate={{ rotate: isDark ? 180 : 0, opacity: isDark ? 0 : 1 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <Sun size={20} strokeWidth={1.75} />
      </motion.span>
      <motion.span
        className="absolute inset-0 flex items-center justify-center"
        initial={false}
        animate={{ rotate: isDark ? 0 : -180, opacity: isDark ? 1 : 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <Moon size={20} strokeWidth={1.75} />
      </motion.span>
    </motion.button>
  );
};
