import type { PasswordEntry } from '../types';

export function filterEntriesByQuery(entries: PasswordEntry[], query: string): PasswordEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return entries;
  return entries.filter(
    (e) =>
      e.title.toLowerCase().includes(q) ||
      e.username.toLowerCase().includes(q) ||
      e.url.toLowerCase().includes(q) ||
      e.notes.toLowerCase().includes(q),
  );
}
