import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Copy,
  Check,
  Eye,
  EyeOff,
  Edit2,
  Trash2,
  ExternalLink,
  Star,
} from 'lucide-react';
import { format } from 'date-fns';
import type { PasswordEntry } from '../../types';
import { useVault } from '../../VaultContext';
import { cn } from '../../lib/utils';
import { EntryTypeIcon } from '../icons/EntryTypeIcon';
import { InfoCard } from '../ui/InfoCard';
import { IconAction } from '../ui/IconAction';
import { AlertDialog } from '../ui/AlertDialog';
import { PasswordPromptDialog } from '../ui/PasswordPromptDialog';

/** After a successful reveal, keep plaintext available for copy (eye stays “open”) for this long. */
const PASSWORD_REVEAL_MS = 5 * 60 * 1000;

export type VaultDetailPanelProps = {
  entry: PasswordEntry;
  onEdit: () => void;
  onDelete: () => void;
  copiedField: string | null;
  onCopy: (text: string, field: string) => void | Promise<void>;
};

export function VaultDetailPanel({
  entry,
  onEdit,
  onDelete,
  copiedField,
  onCopy,
}: VaultDetailPanelProps) {
  const {
    decryptEntryWithSession,
    verifyMasterPassword,
    getDecryptedPassword,
    toggleEntryFavorite,
  } = useVault();

  const [decryptedPassword, setDecryptedPassword] = useState<string | null>(null);
  const [revealVisibleUntil, setRevealVisibleUntil] = useState<number | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [alert, setAlert] = useState<{ title: string; message: string } | null>(null);
  const [passwordPromptOpen, setPasswordPromptOpen] = useState(false);
  const [passwordFieldError, setPasswordFieldError] = useState<string | null>(null);
  const pwdResolverRef = useRef<((v: string | null) => void) | null>(null);

  const clearRevealTimer = useCallback(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const scheduleRevealWindow = useCallback(
    (plain: string) => {
      clearRevealTimer();
      const until = Date.now() + PASSWORD_REVEAL_MS;
      setDecryptedPassword(plain);
      setRevealVisibleUntil(until);
      hideTimerRef.current = setTimeout(() => {
        setDecryptedPassword(null);
        setRevealVisibleUntil(null);
        hideTimerRef.current = null;
      }, PASSWORD_REVEAL_MS);
    },
    [clearRevealTimer],
  );

  useEffect(() => {
    clearRevealTimer();
    setDecryptedPassword(null);
    setRevealVisibleUntil(null);
  }, [entry.id, clearRevealTimer]);

  useEffect(() => () => clearRevealTimer(), [clearRevealTimer]);

  const isPasswordWindowActive =
    decryptedPassword != null &&
    revealVisibleUntil != null &&
    Date.now() < revealVisibleUntil;

  const finishPassword = useCallback((value: string | null) => {
    const r = pwdResolverRef.current;
    pwdResolverRef.current = null;
    setPasswordPromptOpen(false);
    setPasswordFieldError(null);
    r?.(value);
  }, []);

  const requestPassword = useCallback((): Promise<string | null> => {
    return new Promise((resolve) => {
      pwdResolverRef.current = resolve;
      setPasswordFieldError(null);
      setPasswordPromptOpen(true);
    });
  }, []);

  const handlePasswordDialogSubmit = (raw: string) => {
    const t = raw.trim();
    if (!t) {
      setPasswordFieldError('Master password cannot be empty.');
      return;
    }
    finishPassword(t);
  };

  const handlePasswordDialogCancel = () => {
    finishPassword(null);
  };

  const revealPlaintext = useCallback(async (): Promise<string | null> => {
    try {
      const plain = await decryptEntryWithSession(entry.encryptedPassword);
      scheduleRevealWindow(plain);
      return plain;
    } catch (e) {
      const noSession =
        e instanceof Error &&
        (e.message === 'NO_SESSION' || e.name === 'VaultSessionError');
      if (!noSession) {
        setAlert({
          title: 'Decryption failed',
          message: 'Could not decrypt this password. The data may be damaged.',
        });
        return null;
      }

      const pwd = await requestPassword();
      if (!pwd) return null;

      const ok = await verifyMasterPassword(pwd);
      if (!ok) {
        setAlert({
          title: 'Incorrect password',
          message: 'That master password does not match your vault.',
        });
        return null;
      }

      try {
        const plain = await getDecryptedPassword(entry.encryptedPassword, pwd);
        scheduleRevealWindow(plain);
        return plain;
      } catch {
        setAlert({
          title: 'Decryption failed',
          message: 'Could not decrypt this password.',
        });
        return null;
      }
    }
  }, [
    decryptEntryWithSession,
    entry.encryptedPassword,
    getDecryptedPassword,
    requestPassword,
    scheduleRevealWindow,
    verifyMasterPassword,
  ]);

  const handleRevealToggle = useCallback(async () => {
    if (isPasswordWindowActive) {
      return;
    }
    await revealPlaintext();
  }, [isPasswordWindowActive, revealPlaintext]);

  const handleCopyPasswordClick = useCallback(async () => {
    let text = decryptedPassword;
    if (!text || !revealVisibleUntil || Date.now() >= revealVisibleUntil) {
      const got = await revealPlaintext();
      if (got == null) return;
      text = got;
    }
    await onCopy(text, 'password');
  }, [decryptedPassword, revealPlaintext, revealVisibleUntil, onCopy]);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex h-full w-full max-w-5xl flex-1 flex-col overflow-y-auto px-6 py-8 md:px-12 md:py-11"
      >
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="flex items-start gap-5 md:gap-6">
            <div
              className={cn(
                'flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center rounded-[1.35rem]',
                'border border-[var(--lv-border)] bg-[var(--lv-muted)]/50 shadow-inner',
              )}
            >
              <EntryTypeIcon type={entry.type} className="h-9 w-9 text-[var(--lv-accent)]" />
            </div>

            <div>
              <p className="mb-2 font-display text-[11px] uppercase tracking-[0.28em] text-[var(--lv-text-muted)]">
                Secure item
              </p>
              <h1 className="font-display text-[2rem] font-semibold leading-[1.05] tracking-[-0.03em] text-[var(--lv-text-primary)] md:text-[2.65rem]">
                {entry.title}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-[13px] text-[var(--lv-text-muted)]">
                <span>Updated {format(new Date(entry.updatedAt), 'MMM d, yyyy')}</span>
                <span aria-hidden>·</span>
                <button
                  type="button"
                  onClick={() => toggleEntryFavorite(entry.id)}
                  className={cn(
                    'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[13px] font-medium transition',
                    entry.isFavorite
                      ? 'border-[var(--lv-favorite)]/35 bg-[var(--lv-favorite-soft)] text-[var(--lv-favorite)]'
                      : 'border-[var(--lv-border)] text-[var(--lv-text-secondary)] hover:border-[var(--lv-favorite)]/45 hover:bg-[var(--lv-favorite-soft)]/60 hover:text-[var(--lv-favorite)]',
                  )}
                  aria-pressed={!!entry.isFavorite}
                  aria-label={
                    entry.isFavorite ? 'Remove from favorites' : 'Add to favorites'
                  }
                  title={entry.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                >
                  <Star
                    size={12}
                    className={cn(entry.isFavorite ? 'fill-current' : '')}
                  />
                  {entry.isFavorite ? 'Favorite' : 'Add to favorites'}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start">
            <button
              type="button"
              onClick={onEdit}
              className={cn(
                'inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--lv-border)]',
                'bg-[var(--lv-elevated)] text-[var(--lv-text-secondary)] transition hover:text-[var(--lv-accent)]',
              )}
              title="Edit"
            >
              <Edit2 size={18} />
            </button>
            <button
              type="button"
              onClick={onDelete}
              className={cn(
                'inline-flex h-11 w-11 items-center justify-center rounded-2xl border',
                'border-[var(--lv-danger)]/25 bg-[var(--lv-danger-soft)] text-[var(--lv-danger)] transition hover:bg-[var(--lv-danger-soft)]',
              )}
              title="Delete"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {entry.url && (
            <InfoCard label="Website / URL">
              <div className="flex min-w-0 flex-1 items-center">
                <p className="truncate text-[15px] font-medium text-[var(--lv-text-primary)]">{entry.url}</p>
              </div>
              <div className="ml-2 flex items-center gap-0.5">
                <IconAction onClick={() => void onCopy(entry.url, 'url')} title="Copy URL">
                  {copiedField === 'url' ? (
                    <Check size={18} className="text-[var(--lv-success)]" />
                  ) : (
                    <Copy size={18} />
                  )}
                </IconAction>
                <a
                  href={entry.url.startsWith('http') ? entry.url : `https://${entry.url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[var(--lv-text-muted)] transition hover:bg-[var(--lv-accent-soft)] hover:text-[var(--lv-accent)]"
                  title="Open link"
                >
                  <ExternalLink size={18} />
                </a>
              </div>
            </InfoCard>
          )}

          <InfoCard label="Username / Email">
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-medium text-[var(--lv-text-primary)]">
                {entry.username || 'No username'}
              </p>
            </div>
            <div className="ml-2">
              <IconAction onClick={() => void onCopy(entry.username, 'username')} title="Copy username">
                {copiedField === 'username' ? (
                  <Check size={18} className="text-[var(--lv-success)]" />
                ) : (
                  <Copy size={18} />
                )}
              </IconAction>
            </div>
          </InfoCard>

          <InfoCard label="Password">
            <div className="min-w-0 flex-1">
              <p className="truncate font-mono text-[15px] tracking-[0.12em] text-[var(--lv-text-primary)]">
                {isPasswordWindowActive ? decryptedPassword : '••••••••••••••••'}
              </p>
              {isPasswordWindowActive && (
                <p className="mt-1 text-[11px] text-[var(--lv-text-muted)]">
                  Visible for 5 minutes — you can copy multiple times.
                </p>
              )}
            </div>
            <div className="ml-2 flex items-center gap-0.5">
              <IconAction
                onClick={() => void handleRevealToggle()}
                title={
                  isPasswordWindowActive
                    ? 'Password stays visible for 5 minutes after reveal'
                    : 'Show password'
                }
              >
                {isPasswordWindowActive ? <EyeOff size={18} /> : <Eye size={18} />}
              </IconAction>
              <IconAction onClick={() => void handleCopyPasswordClick()} title="Copy password">
                {copiedField === 'password' ? (
                  <Check size={18} className="text-[var(--lv-success)]" />
                ) : (
                  <Copy size={18} />
                )}
              </IconAction>
            </div>
          </InfoCard>

          {entry.notes && (
            <div>
              <label className="mb-2 block font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--lv-text-muted)]">
                Notes
              </label>
              <div
                className={cn(
                  'rounded-[1.35rem] border border-[var(--lv-border)] bg-[var(--lv-elevated)]/80 px-6 py-5 shadow-inner',
                )}
              >
                <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-[var(--lv-text-secondary)]">
                  {entry.notes}
                </p>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      <AlertDialog
        open={alert != null}
        title={alert?.title ?? ''}
        message={alert?.message ?? ''}
        onClose={() => setAlert(null)}
      />

      <PasswordPromptDialog
        open={passwordPromptOpen}
        title="Master password required"
        description="Enter the same master password you use to unlock this vault."
        error={passwordFieldError}
        submitLabel="Continue"
        onSubmit={handlePasswordDialogSubmit}
        onCancel={handlePasswordDialogCancel}
        onClearError={() => setPasswordFieldError(null)}
      />
    </>
  );
}
