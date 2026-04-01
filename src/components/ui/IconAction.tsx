import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

export type IconActionProps = {
  children: ReactNode;
  onClick?: () => void;
  title?: string;
  className?: string;
};

export function IconAction({ children, onClick, title, className }: IconActionProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={cn(
        'inline-flex h-10 w-10 items-center justify-center rounded-xl text-[var(--lv-text-muted)] transition hover:bg-[var(--lv-accent-soft)] hover:text-[var(--lv-accent)]',
        className,
      )}
    >
      {children}
    </button>
  );
}
