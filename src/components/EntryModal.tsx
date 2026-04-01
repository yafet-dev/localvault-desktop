import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Save, RefreshCw, Star } from 'lucide-react';
import { useVault } from '../VaultContext';
import { PasswordEntry, EntryType } from '../types';
import { cn } from '../lib/utils';

interface EntryModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingEntry?: PasswordEntry | null;
}

export const EntryModal: React.FC<EntryModalProps> = ({ isOpen, onClose, editingEntry }) => {
  const { addEntry, updateEntry } = useVault();
  const [title, setTitle] = useState('');
  const [type, setType] = useState<EntryType>('login');
  const [username, setUsername] = useState('');
  const [url, setUrl] = useState('');
  const [password, setPassword] = useState('');
  const [notes, setNotes] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);
  const [masterPassword, setMasterPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingEntry) {
      setTitle(editingEntry.title);
      setType(editingEntry.type);
      setUsername(editingEntry.username);
      setUrl(editingEntry.url);
      setNotes(editingEntry.notes);
      setIsFavorite(!!editingEntry.isFavorite);
      setPassword(''); // Don't pre-fill password for security
    } else {
      setTitle('');
      setType('login');
      setUsername('');
      setUrl('');
      setPassword('');
      setNotes('');
      setIsFavorite(false);
    }
    setMasterPassword('');
    setError('');
  }, [editingEntry, isOpen]);

  const generatePassword = () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
    let pass = "";
    for (let i = 0; i < 16; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(pass);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!masterPassword) {
      setError('Master password is required to encrypt data');
      return;
    }
    
    setIsLoading(true);
    setError('');

    try {
      const data = { title, type, username, url, password, notes, isFavorite };
      if (editingEntry) {
        // If password is empty, we don't update the encrypted password
        const updates = { ...data };
        if (!password) delete (updates as any).password;
        await updateEntry(editingEntry.id, updates, masterPassword);
      } else {
        await addEntry(data, masterPassword);
      }
      onClose();
    } catch (err) {
      setError('Incorrect master password or encryption failed');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white w-full max-w-2xl rounded-apple-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="px-8 py-6 border-b border-apple-gray-100 flex items-center justify-between bg-apple-gray-50/50">
          <h2 className="text-xl font-semibold tracking-tight">
            {editingEntry ? 'Edit Entry' : 'New Entry'}
          </h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-apple-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-600"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Title</label>
              <input 
                required
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="e.g. Gmail, AWS Root"
                className="w-full px-4 py-3 bg-apple-gray-50 border border-apple-gray-100 rounded-apple focus:ring-2 focus:ring-apple-blue/20 focus:border-apple-blue transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Type</label>
              <select 
                value={type}
                onChange={e => setType(e.target.value as EntryType)}
                className="w-full px-4 py-3 bg-apple-gray-50 border border-apple-gray-100 rounded-apple focus:ring-2 focus:ring-apple-blue/20 focus:border-apple-blue transition-all"
              >
                <option value="login">Login / Email</option>
                <option value="server">Server / VPS</option>
                <option value="database">Database</option>
                <option value="note">Secure Note</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Username / Email</label>
              <input 
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="username@example.com"
                className="w-full px-4 py-3 bg-apple-gray-50 border border-apple-gray-100 rounded-apple focus:ring-2 focus:ring-apple-blue/20 focus:border-apple-blue transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">URL / IP</label>
              <input 
                type="text"
                value={url}
                onChange={e => setUrl(e.target.value)}
                placeholder="https://example.com"
                className="w-full px-4 py-3 bg-apple-gray-50 border border-apple-gray-100 rounded-apple focus:ring-2 focus:ring-apple-blue/20 focus:border-apple-blue transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Password</label>
            <div className="flex gap-2">
              <input 
                type="text"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder={editingEntry ? "Leave blank to keep current" : "Enter password"}
                className="flex-1 px-4 py-3 bg-apple-gray-50 border border-apple-gray-100 rounded-apple focus:ring-2 focus:ring-apple-blue/20 focus:border-apple-blue transition-all font-mono"
              />
              <button 
                type="button"
                onClick={generatePassword}
                className="px-4 bg-white border border-apple-gray-200 rounded-apple hover:bg-apple-gray-50 transition-all text-apple-blue flex items-center gap-2 text-sm font-medium"
              >
                <RefreshCw size={16} />
                Generate
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Notes</label>
            <textarea 
              rows={4}
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Additional details..."
              className="w-full px-4 py-3 bg-apple-gray-50 border border-apple-gray-100 rounded-apple focus:ring-2 focus:ring-apple-blue/20 focus:border-apple-blue transition-all resize-none"
            />
          </div>

          <div className="flex items-center gap-2 py-2">
            <button
              type="button"
              onClick={() => setIsFavorite(!isFavorite)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full border transition-all text-sm font-medium",
                isFavorite 
                  ? "bg-yellow-50 border-yellow-200 text-yellow-600" 
                  : "bg-white border-apple-gray-200 text-gray-500 hover:border-apple-gray-300"
              )}
            >
              <Star size={16} className={isFavorite ? "fill-yellow-500" : ""} />
              {isFavorite ? 'Favorite' : 'Add to Favorites'}
            </button>
          </div>

          <div className="pt-6 border-t border-apple-gray-100 space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-red-400 uppercase tracking-wider">Verify Master Password</label>
              <input 
                required
                type="password"
                value={masterPassword}
                onChange={e => setMasterPassword(e.target.value)}
                placeholder="Enter master password to save"
                className="w-full px-4 py-3 bg-red-50/30 border border-red-100 rounded-apple focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all"
              />
            </div>
            
            {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

            <div className="flex gap-3">
              <button 
                type="button"
                onClick={onClose}
                className="flex-1 py-4 bg-apple-gray-100 text-gray-600 rounded-apple font-medium hover:bg-apple-gray-200 transition-all"
              >
                Cancel
              </button>
              <button 
                type="submit"
                disabled={isLoading}
                className="flex-[2] py-4 bg-apple-blue text-white rounded-apple font-medium flex items-center justify-center gap-2 shadow-lg shadow-apple-blue/20 hover:bg-opacity-90 transition-all disabled:opacity-50"
              >
                {isLoading ? <RefreshCw className="animate-spin" size={20} /> : <Save size={20} />}
                {editingEntry ? 'Update Entry' : 'Save Entry'}
              </button>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
