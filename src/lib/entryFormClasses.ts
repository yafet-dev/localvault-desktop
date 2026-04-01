import { cn } from './utils';

export const entryFieldLabelClass =
  'block text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--lv-text-muted)]';

export const entryInputClass = cn(
  'w-full rounded-2xl border border-[var(--lv-border)] bg-[var(--lv-input-bg)] px-4 py-3.5',
  'text-[15px] text-[var(--lv-text-primary)] placeholder:text-[var(--lv-text-muted)]',
  'transition-all duration-200',
  'focus:border-[var(--lv-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--lv-ring)]',
);

export const entryMasterPasswordInputClass = cn(
  entryInputClass,
  'border-[var(--lv-danger)]/25 bg-[var(--lv-danger-soft)]/50 focus:border-[var(--lv-danger)]/50',
);
