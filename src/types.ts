export type EntryType = 'login' | 'server' | 'database' | 'note' | 'other';

export interface PasswordEntry {
  id: string;
  title: string;
  type: EntryType;
  username: string;
  url: string;
  encryptedPassword: string;
  notes: string;
  createdAt: number;
  updatedAt: number;
  isFavorite?: boolean;
}

export interface VaultState {
  isLocked: boolean;
  masterPasswordHash: string | null;
  entries: PasswordEntry[];
  lastActivity: number;
}
