import { RefreshCw, Star } from 'lucide-react';
import type { EntryType } from '../../types';
import type { EntryFormState } from '../../hooks/useEntryFormState';
import { cn } from '../../lib/utils';
import { entryFieldLabelClass, entryInputClass } from '../../lib/entryFormClasses';

export type EntryModalBodyProps = {
  state: EntryFormState;
  isEditing: boolean;
  onFieldChange: <K extends keyof EntryFormState>(key: K, value: EntryFormState[K]) => void;
  onGeneratePassword: () => void;
};

export function EntryModalBody({
  state,
  isEditing,
  onFieldChange,
  onGeneratePassword,
}: EntryModalBodyProps) {
  return (
    <div className="space-y-6 p-6 md:p-8">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label className={entryFieldLabelClass}>Title</label>
          <input
            required
            type="text"
            value={state.title}
            onChange={(e) => onFieldChange('title', e.target.value)}
            placeholder="e.g. Gmail, AWS"
            className={entryInputClass}
          />
        </div>
        <div className="space-y-2">
          <label className={entryFieldLabelClass}>Type</label>
          <select
            value={state.type}
            onChange={(e) => onFieldChange('type', e.target.value as EntryType)}
            className={cn(entryInputClass, 'cursor-pointer')}
          >
            <option value="login">Login / Email</option>
            <option value="server">Server / VPS</option>
            <option value="database">Database</option>
            <option value="note">Secure Note</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label className={entryFieldLabelClass}>Username / Email</label>
          <input
            type="text"
            value={state.username}
            onChange={(e) => onFieldChange('username', e.target.value)}
            placeholder="username@example.com"
            className={entryInputClass}
          />
        </div>
        <div className="space-y-2">
          <label className={entryFieldLabelClass}>URL / IP</label>
          <input
            type="text"
            value={state.url}
            onChange={(e) => onFieldChange('url', e.target.value)}
            placeholder="https://example.com"
            className={entryInputClass}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className={entryFieldLabelClass}>Password</label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={state.password}
            onChange={(e) => onFieldChange('password', e.target.value)}
            placeholder={isEditing ? 'Leave blank to keep current' : 'Enter password'}
            className={cn(entryInputClass, 'flex-1 font-mono text-[14px]')}
          />
          <button
            type="button"
            onClick={onGeneratePassword}
            className={cn(
              'inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl border border-[var(--lv-border)] px-5 py-3.5',
              'text-sm font-medium text-[var(--lv-accent)] transition',
              'hover:border-[var(--lv-accent)]/50 hover:bg-[var(--lv-accent-soft)]',
            )}
          >
            <RefreshCw size={16} />
            Generate
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <label className={entryFieldLabelClass}>Notes</label>
        <textarea
          rows={4}
          value={state.notes}
          onChange={(e) => onFieldChange('notes', e.target.value)}
          placeholder="Additional details…"
          className={cn(entryInputClass, 'resize-none')}
        />
      </div>

      <div className="flex items-center py-1">
        <button
          type="button"
          onClick={() => onFieldChange('isFavorite', !state.isFavorite)}
          className={cn(
            'inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-all',
            state.isFavorite
              ? 'border-[var(--lv-favorite)]/40 bg-[var(--lv-favorite-soft)] text-[var(--lv-favorite)]'
              : 'border-[var(--lv-border)] text-[var(--lv-text-secondary)] hover:border-[var(--lv-border-strong)]',
          )}
        >
          <Star size={16} className={state.isFavorite ? 'fill-current' : ''} />
          {state.isFavorite ? 'Favorite' : 'Add to favorites'}
        </button>
      </div>
    </div>
  );
}
