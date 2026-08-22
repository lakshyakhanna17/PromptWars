import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export function AddTransactionDrawer({ isOpen, onClose, categories, onAdd }) {
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || '');
  const [note, setNote] = useState('');
  const [type, setType] = useState('expense');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || isNaN(amount)) return;

    onAdd({
      id: Math.random().toString(36).substring(2, 9),
      amount: parseFloat(amount),
      type,
      categoryId: type === 'expense' ? categoryId : null,
      note: note || (type === 'expense' ? 'Expense' : 'Income'),
      date: new Date().toISOString(),
    });

    setAmount('');
    setNote('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-white/60 dark:bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-md bg-white dark:bg-black backdrop-blur-2xl rounded-2xl p-6 border border-black/10 dark:border-white/10 shadow-xl dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
          >
            <div className="flex justify-between items-center mb-6 border-b border-black/10 dark:border-white/10 pb-4">
              <h2 className="text-xl font-sans text-black dark:text-white font-bold tracking-wide">New Entry</h2>
              <button onClick={onClose} className="text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white transition-colors bg-black/[0.03] dark:bg-white/[0.03] hover:bg-black/10 dark:hover:bg-white/10 p-1.5 rounded-full">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="flex gap-2 p-1 bg-black/[0.03] dark:bg-white/[0.03] rounded-lg border border-black/10 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setType('expense')}
                  className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${type === 'expense' ? 'bg-black dark:bg-white text-white dark:text-black shadow-md' : 'text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white'}`}
                >
                  Expense
                </button>
                <button
                  type="button"
                  onClick={() => setType('income')}
                  className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${type === 'income' ? 'bg-black dark:bg-white text-white dark:text-black shadow-md' : 'text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white'}`}
                >
                  Income
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-black/50 dark:text-white/50 mb-1 uppercase tracking-wider">Amount</label>
                <div className="relative">
                  <span className="absolute left-0 bottom-2 text-black/50 dark:text-white/50 font-sans text-lg">₹</span>
                  <input
                    type="number"
                    step="1"
                    required
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    className="w-full bg-transparent border-b-2 border-black/10 dark:border-white/10 py-2 pl-6 pr-3 text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors font-mono tabular-nums text-xl font-bold"
                    placeholder="0"
                    autoFocus
                  />
                </div>
              </div>

              {type === 'expense' && (
                <div>
                  <label className="block text-xs font-bold text-black/50 dark:text-white/50 mb-1 uppercase tracking-wider">Category</label>
                  <select
                    value={categoryId}
                    onChange={e => setCategoryId(e.target.value)}
                    className="w-full bg-transparent border-b-2 border-black/10 dark:border-white/10 py-2 text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors cursor-pointer"
                  >
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id} className="bg-white dark:bg-black text-black dark:text-white">{cat.name}</option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-black/50 dark:text-white/50 mb-1 uppercase tracking-wider">Note</label>
                <input
                  type="text"
                  required
                  value={note}
                  onChange={e => setNote(e.target.value)}
                  className="w-full bg-transparent border-b-2 border-black/10 dark:border-white/10 py-2 text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                  placeholder="What was this for?"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-black dark:bg-white text-white dark:text-black font-sans font-bold tracking-wide text-lg py-3 rounded-xl mt-2 shadow-md dark:shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-all active:scale-[0.98]"
              >
                Save Entry
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
