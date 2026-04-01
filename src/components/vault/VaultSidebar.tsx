import { Fragment } from 'react';
import { motion } from 'motion/react';
import { Plus, Search, LogOut } from 'lucide-react';
import type { PasswordEntry } from '../../types';
import { cn } from '../../lib/utils';
import { ThemeToggle } from '../ThemeToggle';
import { VaultEntryRow } from './VaultEntryRow';
import { VaultSearchEmpty } from './VaultSearchEmpty';

export type VaultSidebarProps = {
  search: string;
  onSearchChange: (value: string) => void;
  filteredEntries: PasswordEntry[];
  selectedId: string | null;
  onSelectEntry: (id: string) => void;
  onAdd: () => void;
  onLock: () => void;
};

export function VaultSidebar({
  search,
  onSearchChange,
  filteredEntries,
  selectedId,
  onSelectEntry,
  onAdd,
  onLock,
}: VaultSidebarProps) {
  return (
    <aside
      className={cn(
        'flex w-[300px] shrink-0 flex-col rounded-[1.75rem] border border-[var(--lv-border)] md:w-[320px]',
        'bg-[var(--lv-sidebar)] shadow-[var(--lv-shadow)] backdrop-blur-2xl',
      )}
    >
      <div className="flex items-start justify-between gap-3 px-5 pt-6 md:px-6">
        <div className="min-w-0">
          <p className="mb-1 font-display text-[10px] font-medium uppercase tracking-[0.28em] text-[var(--lv-text-muted)]">
            Encrypted vault
          </p>
          <h2 className="font-display text-2xl font-semibold leading-none tracking-[-0.02em] text-[var(--lv-text-primary)] md:text-[1.65rem]">
            LocalVault
          </h2>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={onLock}
            className={cn(
              'inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[var(--lv-border)]',
              'bg-[var(--lv-surface)] text-[var(--lv-text-secondary)] transition',
              'hover:border-[var(--lv-accent)]/30 hover:text-[var(--lv-accent)]',
            )}
            title="Lock vault"
          >
            <LogOut size={18} strokeWidth={1.75} />
          </button>
        </div>
      </div>

      <div className="px-4 pb-4 pt-5 md:px-5">
        <div className="relative">
          <Search
            className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--lv-text-muted)]"
            strokeWidth={2}
          />
          <input
            type="search"
            placeholder="Search entries…"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className={cn(
              'h-12 w-full rounded-2xl border border-[var(--lv-border)] bg-[var(--lv-input-bg)] pl-11 pr-4',
              'text-[14px] text-[var(--lv-text-primary)] outline-none transition',
              'placeholder:text-[var(--lv-text-muted)]',
              'focus:border-[var(--lv-accent)] focus:ring-2 focus:ring-[var(--lv-ring)]',
            )}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2 pb-2 md:px-3">
        <div className="space-y-1">
          {filteredEntries.map((entry, i) => (
            <Fragment key={entry.id}>
              <VaultEntryRow
                entry={entry}
                index={i}
                active={selectedId === entry.id}
                onSelect={() => onSelectEntry(entry.id)}
              />
            </Fragment>
          ))}
          {filteredEntries.length === 0 && <VaultSearchEmpty />}
        </div>
      </div>

      <div className="p-4 pt-2">
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={onAdd}
          className={cn(
            'flex h-12 w-full items-center justify-center gap-2 rounded-2xl font-medium',
            'bg-gradient-to-br from-[var(--lv-accent)] to-[var(--lv-accent-hover)] text-stone-950',
            'shadow-[var(--lv-shadow-accent)] transition hover:brightness-105',
          )}
        >
          <Plus size={18} strokeWidth={2} />
          <span>New entry</span>
        </motion.button>
      </div>
    </aside>
  );
}
