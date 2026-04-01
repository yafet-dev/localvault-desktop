import { Search } from 'lucide-react';

export function VaultSearchEmpty() {
  return (
    <div className="px-3 py-14 text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--lv-border)] bg-[var(--lv-muted)]/40">
        <Search className="h-5 w-5 text-[var(--lv-text-muted)]" />
      </div>
      <p className="text-[15px] font-medium text-[var(--lv-text-secondary)]">No matches</p>
      <p className="mt-1 text-[13px] text-[var(--lv-text-muted)]">Try another search or add an entry.</p>
    </div>
  );
}
