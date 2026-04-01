import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Lock, ArrowRight, Eye, EyeOff, Sparkles } from 'lucide-react';
import { useVault } from '../VaultContext';
import { cn } from '../lib/utils';
import { ThemeToggle } from './ThemeToggle';

export function LockScreen() {
  const { isSetup, unlock, setup } = useVault();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (!isSetup) {
        if (password.length < 8) {
          setError('Password must be at least 8 characters');
          return;
        }
        if (password !== confirmPassword) {
          setError('Passwords do not match');
          return;
        }
        await setup(password);
      } else {
        const success = await unlock(password);
        if (!success) {
          setError('Incorrect master password');
        }
      }
    } catch {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="lv-app-bg fixed inset-0 z-50 flex min-h-dvh items-center justify-center overflow-hidden px-4 py-10">
      <div className="pointer-events-none absolute right-6 top-6 z-20 md:right-10 md:top-10">
        <div className="pointer-events-auto">
          <ThemeToggle />
        </div>
      </div>

      <div className="pointer-events-none absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-[var(--lv-accent)] opacity-[0.06] blur-3xl dark:opacity-[0.09]" />
      <div className="pointer-events-none absolute -right-24 bottom-1/4 h-64 w-64 rounded-full bg-stone-500 opacity-[0.05] blur-3xl dark:opacity-[0.12]" />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[440px]"
      >
        <div className="mb-10 text-center">
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-[2rem] border border-[var(--lv-border)] bg-[var(--lv-surface-strong)] shadow-[var(--lv-shadow)]"
          >
            <div className="relative">
              <div className="absolute inset-0 animate-pulse rounded-2xl bg-[var(--lv-accent-soft)]" />
              <Shield
                className="relative h-11 w-11 text-[var(--lv-accent)]"
                strokeWidth={1.25}
              />
            </div>
          </motion.div>

          <p className="mb-2 font-display text-xs font-medium uppercase tracking-[0.35em] text-[var(--lv-text-muted)]">
            LocalVault
          </p>
          <h1 className="font-display text-[2rem] font-semibold leading-tight tracking-[-0.02em] text-[var(--lv-text-primary)] md:text-[2.35rem]">
            {isSetup ? 'Welcome back' : 'Create your vault'}
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-[var(--lv-text-secondary)]">
            {isSetup
              ? 'Unlock with your master password — encrypted locally on this device.'
              : 'Choose a strong master password. Everything stays on your machine.'}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.5 }}
          className="rounded-[1.75rem] border border-[var(--lv-border)] bg-[var(--lv-surface)] p-8 shadow-[var(--lv-shadow)] backdrop-blur-xl md:p-10"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isSetup ? 'Master password' : 'New master password'}
                className={cn(
                  'w-full rounded-2xl border border-[var(--lv-border)] bg-[var(--lv-input-bg)] px-5 py-4 pr-14',
                  'font-mono text-[15px] tracking-wide text-[var(--lv-text-primary)]',
                  'placeholder:text-[var(--lv-text-muted)]',
                  'transition-all duration-200',
                  'focus:border-[var(--lv-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--lv-ring)]',
                )}
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl p-2 text-[var(--lv-text-muted)] transition hover:bg-[var(--lv-accent-soft)] hover:text-[var(--lv-accent)]"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {!isSetup && (
              <input
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm master password"
                className={cn(
                  'w-full rounded-2xl border border-[var(--lv-border)] bg-[var(--lv-input-bg)] px-5 py-4',
                  'font-mono text-[15px] tracking-wide text-[var(--lv-text-primary)]',
                  'placeholder:text-[var(--lv-text-muted)]',
                  'transition-all duration-200',
                  'focus:border-[var(--lv-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--lv-ring)]',
                )}
              />
            )}

            <AnimatePresence mode="wait">
              {error && (
                <motion.p
                  key={error}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-center text-sm font-medium text-[var(--lv-danger)]"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            <motion.button
              type="submit"
              disabled={isLoading || !password}
              whileTap={{ scale: isLoading || !password ? 1 : 0.98 }}
              className={cn(
                'group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl py-4 font-medium text-stone-950 transition-all',
                'bg-gradient-to-br from-[var(--lv-accent)] to-[var(--lv-accent-hover)]',
                'shadow-[var(--lv-shadow-accent)]',
                'hover:brightness-105',
                'disabled:pointer-events-none disabled:opacity-45',
              )}
            >
              <span className="relative z-10 flex items-center gap-2 text-[15px] tracking-wide">
                {isLoading ? (
                  'Working…'
                ) : (
                  <>
                    {isSetup ? 'Unlock vault' : 'Create vault'}
                    <ArrowRight
                      size={18}
                      className="transition group-hover:translate-x-0.5"
                    />
                  </>
                )}
              </span>
            </motion.button>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="mt-10 flex items-center justify-center gap-2 text-center text-[13px] text-[var(--lv-text-muted)]"
        >
          <Sparkles size={14} className="shrink-0 text-[var(--lv-accent)] opacity-80" />
          <span className="flex items-center gap-1.5">
            <Lock size={13} className="opacity-70" />
            Local-only encryption. Nothing leaves this device.
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}
