import { useState, useEffect, type FormEvent } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { AppDialog } from './AppDialog';
import { cn } from '../../lib/utils';

export type PasswordPromptDialogProps = {
  open: boolean;
  title: string;
  description: string;
  error?: string | null;
  submitLabel?: string;
  cancelLabel?: string;
  onSubmit: (password: string) => void;
  onCancel: () => void;
  /** Called when the user edits the field (e.g. clear parent validation errors). */
  onClearError?: () => void;
};

export function PasswordPromptDialog({
  open,
  title,
  description,
  error,
  submitLabel = 'Continue',
  cancelLabel = 'Cancel',
  onSubmit,
  onCancel,
  onClearError,
}: PasswordPromptDialogProps) {
  const [value, setValue] = useState('');
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (open) {
      setValue('');
      setShow(false);
    }
  }, [open]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(value);
  };

  return (
    <AppDialog open={open} onClose={onCancel}>
      <h2 className="font-display text-xl font-semibold tracking-tight text-[var(--lv-text-primary)]">
        {title}
      </h2>
      <p className="mt-2 text-[14px] leading-relaxed text-[var(--lv-text-secondary)]">{description}</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="relative">
          <input
            type={show ? 'text' : 'password'}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              onClearError?.();
            }}
            className={cn(
              'w-full rounded-2xl border border-[var(--lv-border)] bg-[var(--lv-input-bg)] px-4 py-3.5 pr-12',
              'font-mono text-[15px] text-[var(--lv-text-primary)]',
              'placeholder:text-[var(--lv-text-muted)]',
              'focus:border-[var(--lv-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--lv-ring)]',
              error && 'border-[var(--lv-danger)]/40',
            )}
            placeholder="Master password"
            autoComplete="current-password"
            autoFocus
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl p-2 text-[var(--lv-text-muted)] hover:bg-[var(--lv-accent-soft)] hover:text-[var(--lv-accent)]"
          >
            {show ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        {error ? (
          <p className="text-sm font-medium text-[var(--lv-danger)]" role="alert">
            {error}
          </p>
        ) : null}

        <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-2xl border border-[var(--lv-border)] px-5 py-3.5 text-[15px] font-medium text-[var(--lv-text-secondary)] transition hover:bg-[var(--lv-muted)]"
          >
            {cancelLabel}
          </button>
          <button
            type="submit"
            className="rounded-2xl bg-gradient-to-br from-[var(--lv-accent)] to-[var(--lv-accent-hover)] px-6 py-3.5 text-[15px] font-medium text-stone-950 shadow-[var(--lv-shadow-accent)] transition hover:brightness-105"
          >
            {submitLabel}
          </button>
        </div>
      </form>
    </AppDialog>
  );
}
