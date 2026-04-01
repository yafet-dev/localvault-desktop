import { useEffect, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

export type AppDialogProps = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  className?: string;
  zClass?: string;
};

export function AppDialog({
  open,
  onClose,
  children,
  className,
  zClass = 'z-[200]',
}: AppDialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className={cn('fixed inset-0 flex items-center justify-center p-4 backdrop-blur-[2px]', zClass)}
      style={{ background: 'var(--lv-overlay)' }}
    >
      <button
        type="button"
        className="absolute inset-0 block cursor-default border-0 bg-transparent p-0"
        aria-label="Close"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'relative z-10 w-full max-w-md rounded-[1.35rem] border border-[var(--lv-border)] bg-[var(--lv-surface-strong)] p-6 shadow-[var(--lv-shadow)] md:p-7',
          className,
        )}
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </motion.div>
    </div>
  );
}
