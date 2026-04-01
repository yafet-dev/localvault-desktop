import { AppDialog } from './AppDialog';

export type AlertDialogProps = {
  open: boolean;
  title: string;
  message: string;
  buttonLabel?: string;
  onClose: () => void;
};

export function AlertDialog({
  open,
  title,
  message,
  buttonLabel = 'OK',
  onClose,
}: AlertDialogProps) {
  return (
    <AppDialog open={open} onClose={onClose}>
      <h2 className="font-display text-xl font-semibold tracking-tight text-[var(--lv-text-primary)]">
        {title}
      </h2>
      <p className="mt-3 text-[15px] leading-relaxed text-[var(--lv-text-secondary)]">{message}</p>
      <div className="mt-8 flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="rounded-2xl bg-gradient-to-br from-[var(--lv-accent)] to-[var(--lv-accent-hover)] px-8 py-3.5 text-[15px] font-medium text-stone-950 shadow-[var(--lv-shadow-accent)] transition hover:brightness-105"
        >
          {buttonLabel}
        </button>
      </div>
    </AppDialog>
  );
}
