import React from 'react';

export function TransactionList({ transactions, categories, onViewAll }) {
  const sorted = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-end mb-6 border-b-2 border-black/10 dark:border-white/10 pb-2">
        <h3 className="text-sm font-bold text-black/50 dark:text-white/50 uppercase tracking-widest">Recent Entries</h3>
        <button onClick={onViewAll} className="text-xs font-bold text-black dark:text-white hover:underline transition-all">View All</button>
      </div>
      <div className="flex flex-col gap-2">
        {sorted.map(t => {
          const cat = categories.find(c => c.id === t.categoryId);
          const isIncome = t.type === 'income';
          const d = new Date(t.date);
          
          return (
            <div key={t.id} className="flex justify-between items-center py-2 border-b border-black/[0.03] dark:border-white/[0.03] hover:bg-black/[0.03] dark:hover:bg-white/[0.03] px-2 -mx-2 rounded-lg transition-colors">
              <div className="flex-1 pr-2">
                <p className="text-black dark:text-white text-sm font-bold break-words leading-tight mb-1.5 pr-2">
                  {t.note}
                </p>
                <div className="flex items-center gap-2 flex-wrap">
                  {cat && <span className="text-black/50 dark:text-white/50 text-[10px] font-bold tracking-wide uppercase">{cat.name}</span>}
                  <span className="text-black/50 dark:text-white/50 text-[10px] font-mono font-normal bg-black/[0.03] dark:bg-white/[0.03] px-1.5 py-0.5 rounded border border-black/10 dark:border-white/10 whitespace-nowrap flex-shrink-0">
                    {d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
              <div className={`tabular-nums font-mono text-sm font-bold whitespace-nowrap flex-shrink-0 ${isIncome ? 'text-black dark:text-white' : 'text-black/50 dark:text-white/50'}`}>
                {isIncome ? '+' : '-'}₹{t.amount.toLocaleString('en-IN', { minimumFractionDigits: 0 })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
