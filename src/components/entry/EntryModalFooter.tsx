import { RefreshCw, Save } from 'lucide-react';
import type { EntryFormState } from '../../hooks/useEntryFormState';
import { cn } from '../../lib/utils';
import { entryFieldLabelClass, entryInputClass, entryMasterPasswordInputClass } from '../../lib/entryFormClasses';

export type EntryModalFooterProps = {
  state: EntryFormState;
  isEditing: boolean;
  isLoading: boolean;
  error: string;
  onFieldChange: <K extends keyof EntryFormState>(key: K, value: EntryFormState[K]) => void;
  onCancel: () => void;
};

export function EntryModalFooter({
  state,
  isEditing,
  isLoading,
  error,
  onFieldChange,
  onCancel,
}: EntryModalFooterProps) {
  return (
    <div className="space-y-4 border-t border-[var(--lv-border)] bg-[var(--lv-muted)]/25 p-6 md:p-8">
      <div className="space-y-2">
        <label className={cn(entryFieldLabelClass, '!text-[var(--lv-danger)]')}>
          Verify master password
        </label>
        <input
          required
          type="password"
          value={state.masterPassword}
          onChange={(e) => onFieldChange('masterPassword', e.target.value)}
          placeholder="Enter master password to save"
          className={entryMasterPasswordInputClass}
        />
      </div>

      {error && <p className="text-sm font-medium text-[var(--lv-danger)]">{error}</p>}

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 rounded-2xl border border-[var(--lv-border)] py-4 font-medium text-[var(--lv-text-secondary)] transition hover:bg-[var(--lv-muted)]"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className={cn(
            'flex-[2] flex items-center justify-center gap-2 rounded-2xl py-4 font-medium',
            'bg-gradient-to-br from-[var(--lv-accent)] to-[var(--lv-accent-hover)] text-stone-950',
            'shadow-[var(--lv-shadow-accent)] transition hover:brightness-105 disabled:opacity-50',
          )}
        >
          {isLoading ? <RefreshCw className="animate-spin" size={20} /> : <Save size={20} />}
          {isEditing ? 'Update entry' : 'Save entry'}
        </button>
      </div>
    </div>
  );
}
