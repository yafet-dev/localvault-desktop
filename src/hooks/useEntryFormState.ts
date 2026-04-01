import { useEffect, useState, useCallback } from 'react';
import type { EntryType, PasswordEntry } from '../types';

const CHARSET =
  'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+';
const GENERATED_LENGTH = 16;

export type EntryFormState = {
  title: string;
  type: EntryType;
  username: string;
  url: string;
  password: string;
  notes: string;
  isFavorite: boolean;
  masterPassword: string;
};

const emptyForm = (): EntryFormState => ({
  title: '',
  type: 'login',
  username: '',
  url: '',
  password: '',
  notes: '',
  isFavorite: false,
  masterPassword: '',
});

function fromEntry(entry: PasswordEntry): Omit<EntryFormState, 'masterPassword' | 'password'> & {
  password: string;
} {
  return {
    title: entry.title,
    type: entry.type,
    username: entry.username,
    url: entry.url,
    notes: entry.notes,
    isFavorite: !!entry.isFavorite,
    password: '',
  };
}

/**
 * Local form state for creating or editing a vault entry. Resets when the modal opens or the edited entry changes.
 */
export function useEntryFormState(
  isOpen: boolean,
  editingEntry: PasswordEntry | null | undefined,
) {
  const [state, setState] = useState<EntryFormState>(() => ({
    ...emptyForm(),
  }));

  useEffect(() => {
    if (!isOpen) return;

    if (editingEntry) {
      setState({
        ...fromEntry(editingEntry),
        masterPassword: '',
      });
    } else {
      setState(emptyForm());
    }
  }, [editingEntry, isOpen]);

  const setField = useCallback(<K extends keyof EntryFormState>(key: K, value: EntryFormState[K]) => {
    setState((s) => ({ ...s, [key]: value }));
  }, []);

  const generatePassword = useCallback(() => {
    let pass = '';
    for (let i = 0; i < GENERATED_LENGTH; i++) {
      pass += CHARSET.charAt(Math.floor(Math.random() * CHARSET.length));
    }
    setField('password', pass);
  }, [setField]);

  return {
    state,
    setField,
    generatePassword,
    clearMasterPassword: () => setField('masterPassword', ''),
  };
}
