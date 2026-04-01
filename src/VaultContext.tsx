import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { PasswordEntry, VaultState } from './types';
import { hashPassword, encrypt, decrypt } from './lib/crypto';

interface VaultContextType {
  isLocked: boolean;
  isSetup: boolean;
  entries: PasswordEntry[];
  unlock: (password: string) => Promise<boolean>;
  lock: () => void;
  setup: (password: string) => Promise<void>;
  addEntry: (entry: Omit<PasswordEntry, 'id' | 'createdAt' | 'updatedAt' | 'encryptedPassword'>, password: string) => Promise<void>;
  updateEntry: (id: string, updates: Partial<Omit<PasswordEntry, 'id' | 'createdAt' | 'updatedAt' | 'encryptedPassword'>>, password: string) => Promise<void>;
  deleteEntry: (id: string) => void;
  getDecryptedPassword: (encrypted: string, password: string) => Promise<string>;
}

const VaultContext = createContext<VaultContextType | undefined>(undefined);

const STORAGE_KEY = 'vault_data';
const AUTO_LOCK_TIMEOUT = 5 * 60 * 1000; // 5 minutes

export const VaultProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<VaultState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return { ...parsed, isLocked: true, lastActivity: Date.now() };
    }
    return {
      isLocked: true,
      masterPasswordHash: null,
      entries: [],
      lastActivity: Date.now(),
    };
  });

  const [currentPassword, setCurrentPassword] = useState<string | null>(null);

  const saveToStorage = useCallback((newState: VaultState) => {
    const { isLocked, lastActivity, ...toSave } = newState;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  }, []);

  const lock = useCallback(() => {
    setState(prev => ({ ...prev, isLocked: true }));
    setCurrentPassword(null);
  }, []);

  const unlock = useCallback(async (password: string) => {
    const hash = await hashPassword(password);
    if (hash === state.masterPasswordHash) {
      setState(prev => ({ ...prev, isLocked: false, lastActivity: Date.now() }));
      setCurrentPassword(password);
      return true;
    }
    return false;
  }, [state.masterPasswordHash]);

  const setup = useCallback(async (password: string) => {
    const hash = await hashPassword(password);

    const newState = {
      ...state,
      masterPasswordHash: hash,
      entries: [] as PasswordEntry[],
      isLocked: false,
      lastActivity: Date.now(),
    };
    setState(newState);
    setCurrentPassword(password);
    saveToStorage(newState);
  }, [state, saveToStorage]);

  const addEntry = useCallback(async (entryData: any, password: string) => {
    const encryptedPassword = await encrypt(entryData.password, password);
    const newEntry: PasswordEntry = {
      ...entryData,
      id: crypto.randomUUID(),
      encryptedPassword,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    delete (newEntry as any).password;

    const newState = {
      ...state,
      entries: [newEntry, ...state.entries],
    };
    setState(newState);
    saveToStorage(newState);
  }, [state, saveToStorage]);

  const updateEntry = useCallback(async (id: string, updates: any, password: string) => {
    let encryptedPassword = undefined;
    if (updates.password) {
      encryptedPassword = await encrypt(updates.password, password);
    }

    const newState = {
      ...state,
      entries: state.entries.map(e => {
        if (e.id === id) {
          const updated = {
            ...e,
            ...updates,
            updatedAt: Date.now(),
          };
          if (encryptedPassword) updated.encryptedPassword = encryptedPassword;
          delete (updated as any).password;
          return updated;
        }
        return e;
      }),
    };
    setState(newState);
    saveToStorage(newState);
  }, [state, saveToStorage]);

  const deleteEntry = useCallback((id: string) => {
    const newState = {
      ...state,
      entries: state.entries.filter(e => e.id !== id),
    };
    setState(newState);
    saveToStorage(newState);
  }, [state, saveToStorage]);

  const getDecryptedPassword = useCallback(async (encrypted: string, password: string) => {
    return await decrypt(encrypted, password);
  }, []);

  // Auto-lock logic
  useEffect(() => {
    if (state.isLocked) return;

    const handleActivity = () => {
      setState(prev => ({ ...prev, lastActivity: Date.now() }));
    };

    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('keydown', handleActivity);

    const interval = setInterval(() => {
      if (Date.now() - state.lastActivity > AUTO_LOCK_TIMEOUT) {
        lock();
      }
    }, 10000);

    return () => {
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      clearInterval(interval);
    };
  }, [state.isLocked, state.lastActivity, lock]);

  return (
    <VaultContext.Provider
      value={{
        isLocked: state.isLocked,
        isSetup: !!state.masterPasswordHash,
        entries: state.entries,
        unlock,
        lock,
        setup,
        addEntry,
        updateEntry,
        deleteEntry,
        getDecryptedPassword,
      }}
    >
      {children}
    </VaultContext.Provider>
  );
};

export const useVault = () => {
  const context = useContext(VaultContext);
  if (!context) throw new Error('useVault must be used within a VaultProvider');
  return context;
};
