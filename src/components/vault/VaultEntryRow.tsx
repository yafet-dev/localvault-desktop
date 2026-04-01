import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import type { PasswordEntry } from '../../types';
import { EntryTypeIcon } from '../icons/EntryTypeIcon';
import { cn } from '../../lib/utils';

export type VaultEntryRowProps = {
  entry: PasswordEntry;
  index: number;
  active: boolean;
  onSelect: () => void;
};

export function VaultEntryRow({ entry, index, active, onSelect }: VaultEntryRowProps) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        delay: index * 0.03,
        duration: 0.28,
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={onSelect}
      className={cn(
        'group flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition-all duration-200',
        active
          ? 'bg-gradient-to-br from-[var(--lv-accent)] to-[var(--lv-accent-hover)] text-stone-950 shadow-[var(--lv-shadow-accent)]'
          : 'text-[var(--lv-text-primary)] hover:bg-[var(--lv-accent-soft)]',
      )}
    >
      <div
        className={cn(
          'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all',
          active
            ? 'border-stone-900/10 bg-stone-950/10'
            : 'border-[var(--lv-border)] bg-[var(--lv-muted)]/50',
        )}
      >
        <EntryTypeIcon
          type={entry.type}
          className={cn('h-5 w-5', active ? 'text-stone-900' : 'text-[var(--lv-accent)]')}
        />
      </div>

      <div className="min-w-0 flex-1">
        <div className={cn('truncate text-[14px] font-medium', active && 'font-semibold')}>
          {entry.title}
        </div>
        <div
          className={cn(
            'truncate text-[12px]',
            active ? 'text-stone-800/80' : 'text-[var(--lv-text-muted)]',
          )}
        >
          {entry.username || entry.url || 'No details'}
        </div>
      </div>

      <ChevronRight
        size={14}
        strokeWidth={2}
        className={cn(
          'shrink-0 transition-all',
          active
            ? 'translate-x-0 opacity-100'
            : 'translate-x-[-2px] opacity-0 group-hover:translate-x-0 group-hover:opacity-100',
        )}
      />
    </motion.button>
  );
}
