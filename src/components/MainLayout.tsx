import { Fragment, useMemo, useState, useCallback } from 'react';
import { AnimatePresence } from 'motion/react';
import type { PasswordEntry } from '../types';
import { useVault } from '../VaultContext';
import { filterEntriesByQuery } from '../lib/filterEntries';
import { useClipboardField } from '../hooks/useClipboardField';
import { VaultSidebar } from './vault/VaultSidebar';
import { VaultDetailPanel } from './vault/VaultDetailPanel';
import { VaultEmptyState } from './vault/VaultEmptyState';
import { ConfirmDialog } from './ui/ConfirmDialog';

export type MainLayoutProps = {
  onAdd: () => void;
  onEdit: (entry: PasswordEntry) => void;
};

export function MainLayout({ onAdd, onEdit }: MainLayoutProps) {
  const { entries, lock, deleteEntry } = useVault();
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { copiedField, copy } = useClipboardField();

  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; entryId: string | null }>({
    open: false,
    entryId: null,
  });

  const filteredEntries = useMemo(
    () => filterEntriesByQuery(entries, search),
    [entries, search],
  );

  const selectedEntry = useMemo(
    () => entries.find((e) => e.id === selectedId) ?? null,
    [entries, selectedId],
  );

  const handleSelectEntry = useCallback((id: string) => {
    setSelectedId(id);
  }, []);

  const handleDeleteRequest = useCallback(() => {
    if (!selectedEntry) return;
    setDeleteConfirm({ open: true, entryId: selectedEntry.id });
  }, [selectedEntry]);

  const handleDeleteCancel = useCallback(() => {
    setDeleteConfirm({ open: false, entryId: null });
  }, []);

  const handleDeleteConfirm = useCallback(() => {
    if (deleteConfirm.entryId) {
      deleteEntry(deleteConfirm.entryId);
      setSelectedId(null);
    }
    setDeleteConfirm({ open: false, entryId: null });
  }, [deleteConfirm.entryId, deleteEntry]);

  return (
    <div className="lv-app-bg h-screen overflow-hidden text-[var(--lv-text-primary)] transition-colors duration-300">
      <div className="flex h-full gap-3 p-3 md:gap-4 md:p-4">
        <VaultSidebar
          search={search}
          onSearchChange={setSearch}
          filteredEntries={filteredEntries}
          selectedId={selectedId}
          onSelectEntry={handleSelectEntry}
          onAdd={onAdd}
          onLock={lock}
        />

        <main
          className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-[1.75rem] border border-[var(--lv-border)] bg-[var(--lv-surface)] shadow-[var(--lv-shadow)] backdrop-blur-2xl md:rounded-[2rem]"
        >
          <AnimatePresence mode="wait">
            {selectedEntry ? (
              <Fragment key={selectedEntry.id}>
                <VaultDetailPanel
                  entry={selectedEntry}
                  onEdit={() => onEdit(selectedEntry)}
                  onDelete={handleDeleteRequest}
                  copiedField={copiedField}
                  onCopy={copy}
                />
              </Fragment>
            ) : (
              <Fragment key="vault-empty">
                <VaultEmptyState onAdd={onAdd} />
              </Fragment>
            )}
          </AnimatePresence>
        </main>
      </div>

      <ConfirmDialog
        open={deleteConfirm.open}
        title="Delete this entry?"
        description="Are you sure you want to delete this entry? This action cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        variant="danger"
        onCancel={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}
