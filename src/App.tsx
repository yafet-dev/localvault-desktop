/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { VaultProvider, useVault } from './VaultContext';
import { LockScreen } from './components/LockScreen';
import { MainLayout } from './components/MainLayout';
import { EntryModal } from './components/EntryModal';
import { PasswordEntry } from './types';

function VaultApp() {
  const { isLocked } = useVault();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<PasswordEntry | null>(null);

  const handleAdd = () => {
    setEditingEntry(null);
    setIsModalOpen(true);
  };

  const handleEdit = (entry: PasswordEntry) => {
    setEditingEntry(entry);
    setIsModalOpen(true);
  };

  if (isLocked) {
    return <LockScreen />;
  }

  return (
    <>
      <MainLayout onAdd={handleAdd} onEdit={handleEdit} />
      <EntryModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        editingEntry={editingEntry}
      />
    </>
  );
}

export default function App() {
  return (
    <VaultProvider>
      <VaultApp />
    </VaultProvider>
  );
}

