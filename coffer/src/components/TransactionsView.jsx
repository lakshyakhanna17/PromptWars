import React, { useState } from 'react';
import { Search } from 'lucide-react';

export function TransactionsView({ transactions, categories }) {
  const [searchTerm, setSearchTerm] = useState('');

  const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date));
  
  const filteredTransactions = sortedTransactions.filter(t => 
    t.note.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (categories.find(c => c.id === t.categoryId)?.name || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-serif text-black dark:text-white font-bold mb-1">Transactions</h2>
          <p className="text-black/50 dark:text-white/50 text-sm font-bold tracking-wide">Detailed entry history</p>
        </div>
        
        <div className="relative w-full md:w-72">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-black/50 dark:text-white/50" />
          <input 
            type="text" 
            placeholder="Search entries..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-black/[0.03] dark:bg-white/[0.03] border border-black/10 dark:border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-black dark:text-white focus:outline-none focus:border-black/40 dark:focus:border-white/40 transition-colors backdrop-blur-md"
          />
        </div>
      </div>

      <div className="bg-black/[0.03] dark:bg-white/[0.03] backdrop-blur-2xl border border-black/10 dark:border-white/10 rounded-2xl shadow-xl dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.03]">
                <th className="p-4 text-xs font-bold text-black/50 dark:text-white/50 uppercase tracking-wider">Date</th>
                <th className="p-4 text-xs font-bold text-black/50 dark:text-white/50 uppercase tracking-wider">Details</th>
                <th className="p-4 text-xs font-bold text-black/50 dark:text-white/50 uppercase tracking-wider">Category</th>
                <th className="p-4 text-xs font-bold text-black/50 dark:text-white/50 uppercase tracking-wider text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((t, index) => {
                const isIncome = t.type === 'income';
                const cat = categories.find(c => c.id === t.categoryId);
                const d = new Date(t.date);
                
                return (
                  <tr key={t.id} className={`border-b border-black/10 dark:border-white/10 hover:bg-black/[0.03] dark:hover:bg-white/[0.03] transition-colors ${index % 2 === 0 ? 'bg-transparent' : 'bg-black/5 dark:bg-white/5'}`}>
                    <td className="p-4 whitespace-nowrap flex flex-col gap-1">
                      <span className="text-black dark:text-white font-mono text-sm">{d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                      <span className="text-black/50 dark:text-white/50 font-mono text-xs">{d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
                    </td>
                    <td className="p-4">
                      <span className="text-black dark:text-white font-bold">{t.note}</span>
                    </td>
                    <td className="p-4">
                      {cat ? (
                        <span className="inline-block px-2.5 py-1 rounded-md text-xs font-bold tracking-wide border border-black/10 dark:border-white/10 shadow-sm bg-black/[0.03] dark:bg-white/[0.03]">
                          {cat.name}
                        </span>
                      ) : (
                        <span className="text-black/50 dark:text-white/50 text-sm italic">-</span>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      <span className={`font-mono font-bold text-base ${isIncome ? 'text-black dark:text-white' : 'text-black/50 dark:text-white/50'}`}>
                        {isIncome ? '+' : '-'}₹{t.amount.toLocaleString('en-IN')}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {filteredTransactions.length === 0 && (
                <tr>
                  <td colSpan="4" className="p-8 text-center text-black/50 dark:text-white/50 font-bold">
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
