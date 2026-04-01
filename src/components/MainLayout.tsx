import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Search, 
  LogOut, 
  Mail, 
  Server, 
  Database, 
  FileText, 
  Shield, 
  Star,
  ChevronRight,
  Copy,
  Check,
  Eye,
  EyeOff,
  Edit2,
  Trash2,
  ExternalLink,
  MoreVertical
} from 'lucide-react';
import { useVault } from '../VaultContext';
import { PasswordEntry, EntryType } from '../types';
import { cn } from '../lib/utils';
import { format } from 'date-fns';

const TypeIcon = ({ type, className }: { type: EntryType; className?: string }) => {
  switch (type) {
    case 'login': return <Mail className={className} />;
    case 'server': return <Server className={className} />;
    case 'database': return <Database className={className} />;
    case 'note': return <FileText className={className} />;
    default: return <Shield className={className} />;
  }
};

export const MainLayout: React.FC<{ onAdd: () => void; onEdit: (entry: PasswordEntry) => void }> = ({ onAdd, onEdit }) => {
  const { entries, lock, deleteEntry, getDecryptedPassword } = useVault();
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [decryptedPassword, setDecryptedPassword] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const filteredEntries = useMemo(() => {
    return entries.filter(e => 
      e.title.toLowerCase().includes(search.toLowerCase()) ||
      e.username.toLowerCase().includes(search.toLowerCase()) ||
      e.url.toLowerCase().includes(search.toLowerCase()) ||
      e.notes.toLowerCase().includes(search.toLowerCase())
    );
  }, [entries, search]);

  const selectedEntry = useMemo(() => 
    entries.find(e => e.id === selectedId), 
  [entries, selectedId]);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
    
    // Auto-clear clipboard after 30 seconds for passwords
    if (field === 'password') {
      setTimeout(() => {
        navigator.clipboard.writeText('');
      }, 30000);
    }
  };

  const handleReveal = async () => {
    if (showPassword) {
      setShowPassword(false);
      setDecryptedPassword(null);
    } else if (selectedEntry) {
      // In a real app, we'd prompt for master password again or use the one stored in context
      // For this MVP, we'll assume the user is authenticated if they are in this view
      // We need the password from the user to decrypt. 
      // Since we don't store the password in plain text in context (for security), 
      // we'd normally prompt here. But for the sake of the demo, I'll add a prompt.
      const pass = prompt('Enter master password to reveal:');
      if (pass) {
        try {
          const decrypted = await getDecryptedPassword(selectedEntry.encryptedPassword, pass);
          setDecryptedPassword(decrypted);
          setShowPassword(true);
        } catch (e) {
          alert('Incorrect password');
        }
      }
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this entry? This action cannot be undone.')) {
      deleteEntry(id);
      setSelectedId(null);
    }
  };

  return (
    <div className="flex h-screen bg-apple-gray-50 overflow-hidden">
      {/* Sidebar */}
      <div className="w-80 flex flex-col border-r border-apple-gray-200 bg-white/50 backdrop-blur-xl">
        <div className="p-6 pb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold tracking-tight">Vault</h2>
          <button 
            onClick={lock}
            className="p-2 hover:bg-apple-gray-100 rounded-full transition-colors text-gray-500"
            title="Lock Vault"
          >
            <LogOut size={18} />
          </button>
        </div>

        <div className="px-4 mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text"
              placeholder="Search items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-apple-gray-100 border-none rounded-apple focus:ring-2 focus:ring-apple-blue/20 transition-all text-sm"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-2 space-y-1">
          {filteredEntries.map(entry => (
            <button
              key={entry.id}
              onClick={() => setSelectedId(entry.id)}
              className={cn(
                "w-full flex items-center gap-3 p-3 rounded-apple transition-all text-left group",
                selectedId === entry.id 
                  ? "bg-apple-blue text-white shadow-lg shadow-apple-blue/20" 
                  : "hover:bg-apple-gray-100 text-gray-700"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                selectedId === entry.id ? "bg-white/20" : "bg-white border border-apple-gray-100 shadow-sm"
              )}>
                <TypeIcon type={entry.type} className={selectedId === entry.id ? "text-white" : "text-apple-blue"} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium truncate text-sm">{entry.title}</div>
                <div className={cn(
                  "text-xs truncate",
                  selectedId === entry.id ? "text-white/70" : "text-gray-400"
                )}>
                  {entry.username || entry.url || 'No details'}
                </div>
              </div>
              <ChevronRight size={14} className={cn(
                "shrink-0 transition-transform",
                selectedId === entry.id ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              )} />
            </button>
          ))}
          
          {filteredEntries.length === 0 && (
            <div className="text-center py-12 px-4">
              <div className="text-gray-400 text-sm">No items found</div>
            </div>
          )}
        </div>

        <div className="p-4">
          <button 
            onClick={onAdd}
            className="w-full py-3 bg-apple-blue text-white rounded-apple font-medium flex items-center justify-center gap-2 shadow-lg shadow-apple-blue/20 hover:bg-opacity-90 active:scale-[0.98] transition-all"
          >
            <Plus size={18} />
            <span>Add New Entry</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-white">
        <AnimatePresence mode="wait">
          {selectedEntry ? (
            <motion.div 
              key={selectedEntry.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex-1 flex flex-col p-12 max-w-4xl mx-auto w-full overflow-y-auto"
            >
              <div className="flex items-start justify-between mb-12">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-apple-gray-50 rounded-3xl flex items-center justify-center border border-apple-gray-100 shadow-sm">
                    <TypeIcon type={selectedEntry.type} className="w-10 h-10 text-apple-blue" />
                  </div>
                  <div>
                    <h1 className="text-4xl font-bold tracking-tight mb-2">{selectedEntry.title}</h1>
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <span>Last updated {format(selectedEntry.updatedAt, 'MMM d, yyyy')}</span>
                      {selectedEntry.isFavorite && (
                        <>
                          <span>•</span>
                          <Star size={14} className="fill-yellow-400 text-yellow-400" />
                          <span className="text-yellow-600 font-medium">Favorite</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => onEdit(selectedEntry)}
                    className="p-3 hover:bg-apple-gray-100 rounded-full transition-colors text-gray-600"
                    title="Edit"
                  >
                    <Edit2 size={20} />
                  </button>
                  <button 
                    onClick={() => handleDelete(selectedEntry.id)}
                    className="p-3 hover:bg-red-50 rounded-full transition-colors text-red-500"
                    title="Delete"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>

              <div className="space-y-8">
                {/* URL Section */}
                {selectedEntry.url && (
                  <div className="group">
                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Website / URL</label>
                    <div className="flex items-center gap-3 p-4 bg-apple-gray-50 rounded-apple-lg border border-apple-gray-100 group-hover:border-apple-blue/30 transition-colors">
                      <div className="flex-1 font-medium text-gray-700 truncate">{selectedEntry.url}</div>
                      <div className="flex items-center gap-1">
                        <button 
                          onClick={() => handleCopy(selectedEntry.url, 'url')}
                          className="p-2 hover:bg-white rounded-lg transition-all text-gray-400 hover:text-apple-blue"
                        >
                          {copiedField === 'url' ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                        </button>
                        <a 
                          href={selectedEntry.url.startsWith('http') ? selectedEntry.url : `https://${selectedEntry.url}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 hover:bg-white rounded-lg transition-all text-gray-400 hover:text-apple-blue"
                        >
                          <ExternalLink size={18} />
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                {/* Username Section */}
                <div className="group">
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Username / Email</label>
                  <div className="flex items-center gap-3 p-4 bg-apple-gray-50 rounded-apple-lg border border-apple-gray-100 group-hover:border-apple-blue/30 transition-colors">
                    <div className="flex-1 font-medium text-gray-700 truncate">{selectedEntry.username || 'No username'}</div>
                    <button 
                      onClick={() => handleCopy(selectedEntry.username, 'username')}
                      className="p-2 hover:bg-white rounded-lg transition-all text-gray-400 hover:text-apple-blue"
                    >
                      {copiedField === 'username' ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                    </button>
                  </div>
                </div>

                {/* Password Section */}
                <div className="group">
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Password</label>
                  <div className="flex items-center gap-3 p-4 bg-apple-gray-50 rounded-apple-lg border border-apple-gray-100 group-hover:border-apple-blue/30 transition-colors">
                    <div className="flex-1 font-mono text-gray-700 tracking-wider">
                      {showPassword ? decryptedPassword : '••••••••••••••••'}
                    </div>
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={handleReveal}
                        className="p-2 hover:bg-white rounded-lg transition-all text-gray-400 hover:text-apple-blue"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                      <button 
                        onClick={() => {
                          if (decryptedPassword) handleCopy(decryptedPassword, 'password');
                          else handleReveal().then(() => {
                            // This is a bit hacky for the demo
                            alert('Password revealed. Click copy again to copy to clipboard.');
                          });
                        }}
                        className="p-2 hover:bg-white rounded-lg transition-all text-gray-400 hover:text-apple-blue"
                      >
                        {copiedField === 'password' ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Notes Section */}
                {selectedEntry.notes && (
                  <div>
                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Notes</label>
                    <div className="p-6 bg-apple-gray-50 rounded-apple-lg border border-apple-gray-100 text-gray-600 leading-relaxed whitespace-pre-wrap">
                      {selectedEntry.notes}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
              <div className="w-24 h-24 bg-apple-gray-50 rounded-full flex items-center justify-center mb-6">
                <Shield className="w-12 h-12 text-apple-gray-200" />
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-gray-400 mb-2">No Item Selected</h2>
              <p className="text-gray-400 max-w-xs">Select an item from the sidebar to view its details or create a new one.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
