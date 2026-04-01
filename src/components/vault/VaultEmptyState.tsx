import { motion } from 'motion/react';
import { Plus, Shield } from 'lucide-react';
import { cn } from '../../lib/utils';

export type VaultEmptyStateProps = {
  onAdd: () => void;
};

export function VaultEmptyState({ onAdd }: VaultEmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center"
    >
      <div
        className={cn(
          'mb-8 flex h-24 w-24 items-center justify-center rounded-[1.75rem]',
          'border border-[var(--lv-border)] bg-[var(--lv-muted)]/40',
        )}
      >
        <Shield className="h-11 w-11 text-[var(--lv-text-muted)]" strokeWidth={1.25} />
      </div>
      <p className="font-display text-xs uppercase tracking-[0.3em] text-[var(--lv-text-muted)]">Your vault</p>
      <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--lv-text-primary)]">
        Nothing selected
      </h2>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[var(--lv-text-secondary)]">
        Pick an entry from the list or create a new one. Everything stays encrypted on this device.
      </p>
      <motion.button
        type="button"
        whileTap={{ scale: 0.98 }}
        onClick={onAdd}
        className={cn(
          'mt-9 inline-flex h-12 items-center justify-center gap-2 rounded-2xl px-8 font-medium',
          'bg-gradient-to-br from-[var(--lv-accent)] to-[var(--lv-accent-hover)] text-stone-950',
          'shadow-[var(--lv-shadow-accent)] transition hover:brightness-105',
        )}
      >
        <Plus size={18} />
        New entry
      </motion.button>
    </motion.div>
  );
}
