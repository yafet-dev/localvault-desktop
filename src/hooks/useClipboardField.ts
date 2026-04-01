import { useCallback, useState } from 'react';

const COPY_FEEDBACK_MS = 2000;
const PASSWORD_CLIPBOARD_CLEAR_MS = 30_000;

/**
 * Tracks which logical "field" was last copied (for checkmark UI) and writes to the clipboard.
 */
export function useClipboardField() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copy = useCallback(async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), COPY_FEEDBACK_MS);

      if (field === 'password') {
        window.setTimeout(() => {
          void navigator.clipboard.writeText('');
        }, PASSWORD_CLIPBOARD_CLEAR_MS);
      }
    } catch (e) {
      console.error('Clipboard copy failed:', e);
    }
  }, []);

  return { copiedField, copy };
}
