import { X } from 'lucide-react';
import { ThemeToggle } from '../ThemeToggle';

export type EntryModalHeaderProps = {
  isEditing: boolean;
  onClose: () => void;
};

export function EntryModalHeader({ isEditing, onClose }: EntryModalHeaderProps) {
  return (
    <div className="flex items-center justify-between border-b border-[var(--lv-border)] bg-[var(--lv-muted)]/30 px-6 py-5 md:px-8">
      <div>
        <p className="mb-1 font-display text-xs uppercase tracking-[0.25em] text-[var(--lv-text-muted)]">
          Entry
        </p>
        <h2 className="font-display text-xl font-semibold tracking-tight text-[var(--lv-text-primary)] md:text-2xl">
          {isEditing ? 'Edit entry' : 'New entry'}
        </h2>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <button
          type="button"
          onClick={onClose}
          className="rounded-2xl p-2.5 text-[var(--lv-text-muted)] transition hover:bg-[var(--lv-accent-soft)] hover:text-[var(--lv-text-primary)]"
        >
          <X size={22} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
