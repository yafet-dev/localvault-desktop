import { useState, useCallback, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { useVault } from '../VaultContext';
import type { PasswordEntry } from '../types';
import { useEntryFormState } from '../hooks/useEntryFormState';
import { EntryModalHeader } from './entry/EntryModalHeader';
import { EntryModalBody } from './entry/EntryModalBody';
import { EntryModalFooter } from './entry/EntryModalFooter';

export type EntryModalProps = {
  isOpen: boolean;
  onClose: () => void;
  editingEntry?: PasswordEntry | null;
};

export function EntryModal({ isOpen, onClose, editingEntry }: EntryModalProps) {
  const { addEntry, updateEntry, verifyMasterPassword } = useVault();
  const { state, setField, generatePassword, clearMasterPassword } = useEntryFormState(
    isOpen,
    editingEntry,
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      const master = state.masterPassword.trim();
      if (!master) {
        setError('Master password is required to encrypt data');
        return;
      }

      setIsLoading(true);
      setError('');

      try {
        const valid = await verifyMasterPassword(master);
        if (!valid) {
          setError('Incorrect master password');
          clearMasterPassword();
          return;
        }

        const data = {
          title: state.title,
          type: state.type,
          username: state.username,
          url: state.url,
          password: state.password,
          notes: state.notes,
          isFavorite: state.isFavorite,
        };

        if (editingEntry) {
          const updates = { ...data };
          if (!state.password) delete (updates as { password?: string }).password;
          await updateEntry(editingEntry.id, updates, master);
        } else {
          await addEntry(data, master);
        }
        onClose();
      } catch {
        setError('Could not save entry. Please try again.');
        clearMasterPassword();
      } finally {
        setIsLoading(false);
      }
    },
    [state, editingEntry, addEntry, updateEntry, verifyMasterPassword, onClose, clearMasterPassword],
  );

  if (!isOpen) return null;

  const isEditing = !!editingEntry;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-[3px]"
      style={{ background: 'var(--lv-overlay)' }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-[1.75rem] border border-[var(--lv-border)] bg-[var(--lv-surface-strong)] shadow-[var(--lv-shadow)]"
      >
        <EntryModalHeader isEditing={isEditing} onClose={onClose} />

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-y-auto">
          <EntryModalBody
            state={state}
            isEditing={isEditing}
            onFieldChange={setField}
            onGeneratePassword={generatePassword}
          />
          <EntryModalFooter
            state={state}
            isEditing={isEditing}
            isLoading={isLoading}
            error={error}
            onFieldChange={setField}
            onCancel={onClose}
          />
        </form>
      </motion.div>
    </div>
  );
}
