import { AppDialog } from './AppDialog';
import { cn } from '../../lib/utils';

export type ConfirmDialogProps = {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'default' | 'danger';
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'default',
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <AppDialog open={open} onClose={onCancel}>
      <h2 className="font-display text-xl font-semibold tracking-tight text-[var(--lv-text-primary)]">
        {title}
      </h2>
      <p className="mt-3 text-[15px] leading-relaxed text-[var(--lv-text-secondary)]">{description}</p>
      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-2xl border border-[var(--lv-border)] px-5 py-3.5 text-[15px] font-medium text-[var(--lv-text-secondary)] transition hover:bg-[var(--lv-muted)]"
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className={cn(
            'rounded-2xl px-5 py-3.5 text-[15px] font-medium transition',
            variant === 'danger'
              ? 'bg-[var(--lv-danger)] text-white hover:brightness-110'
              : 'bg-gradient-to-br from-[var(--lv-accent)] to-[var(--lv-accent-hover)] text-stone-950 shadow-[var(--lv-shadow-accent)] hover:brightness-105',
          )}
        >
          {confirmLabel}
        </button>
      </div>
    </AppDialog>
  );
}
