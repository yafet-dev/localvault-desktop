import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { useVault } from '../VaultContext';
import { cn } from '../lib/utils';

export const LockScreen: React.FC = () => {
  const { isSetup, unlock, setup } = useVault();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (!isSetup) {
        if (password.length < 8) {
          setError('Password must be at least 8 characters');
          return;
        }
        if (password !== confirmPassword) {
          setError('Passwords do not match');
          return;
        }
        await setup(password);
      } else {
        const success = await unlock(password);
        if (!success) {
          setError('Incorrect master password');
        }
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-apple-gray-50 z-50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md p-8 text-center"
      >
        <div className="mb-8 flex justify-center">
          <div className="w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center border border-apple-gray-100">
            <Shield className="w-10 h-10 text-apple-blue" />
          </div>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight mb-2">
          {isSetup ? 'Welcome Back' : 'Secure Your Vault'}
        </h1>
        <p className="text-gray-500 mb-8">
          {isSetup
            ? 'Enter your master password to unlock'
            : 'Set a strong master password to encrypt your data'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={isSetup ? 'Master Password' : 'New Master Password'}
              className="w-full px-5 py-4 bg-white border border-apple-gray-200 rounded-apple-lg focus:outline-none focus:ring-2 focus:ring-apple-blue/20 focus:border-apple-blue transition-all shadow-sm"
              autoFocus
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {!isSetup && (
            <input
              type={showPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm Master Password"
              className="w-full px-5 py-4 bg-white border border-apple-gray-200 rounded-apple-lg focus:outline-none focus:ring-2 focus:ring-apple-blue/20 focus:border-apple-blue transition-all shadow-sm"
            />
          )}

          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="text-red-500 text-sm font-medium"
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={isLoading || !password}
            className={cn(
              "w-full py-4 bg-apple-blue text-white rounded-apple-lg font-medium flex items-center justify-center gap-2 transition-all hover:bg-opacity-90 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none shadow-lg shadow-apple-blue/20",
              isLoading && "animate-pulse"
            )}
          >
            {isLoading ? 'Processing...' : isSetup ? 'Unlock Vault' : 'Create Vault'}
            {!isLoading && <ArrowRight size={20} />}
          </button>
        </form>

        <div className="mt-12 flex items-center justify-center gap-2 text-gray-400 text-sm">
          <Lock size={14} />
          <span>Local-only encryption. Your data never leaves this device.</span>
        </div>
      </motion.div>
    </div>
  );
};
