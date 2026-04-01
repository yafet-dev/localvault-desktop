import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

export type InfoCardProps = {
  label: string;
  children: ReactNode;
  className?: string;
};

export function InfoCard({ label, children, className }: InfoCardProps) {
  return (
    <div className={cn(className)}>
      <label className="mb-2 block font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--lv-text-muted)]">
        {label}
      </label>
      <div
        className={cn(
          'group flex min-h-[72px] items-center rounded-[1.35rem] border border-[var(--lv-border)] bg-[var(--lv-elevated)]/75 px-5 py-4',
          'transition hover:border-[var(--lv-accent)]/25',
        )}
      >
        {children}
      </div>
    </div>
  );
}
