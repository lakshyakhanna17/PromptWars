import React from 'react';

export function BudgetsView({ categories, transactions, onUpdateCategory }) {
  return (
    <div className="flex flex-col gap-6 pt-4">
      <h2 className="text-xl font-serif text-black dark:text-white border-b-2 border-black/10 dark:border-white/10 pb-2 inline-block">Monthly Budgets</h2>
      {categories.map(cat => {
        const spent = transactions
          .filter(t => t.categoryId === cat.id && t.type === 'expense')
          .reduce((sum, t) => sum + t.amount, 0);
          
        const percent = (spent / cat.monthlyCap) * 100;
        const isOver = spent > cat.monthlyCap;

        return (
          <div key={cat.id} className="bg-black/[0.03] dark:bg-white/[0.03] backdrop-blur-xl border border-black/10 dark:border-white/10 rounded-2xl p-5 shadow-xl dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] relative overflow-hidden">
            <div className={`absolute top-0 left-0 w-1.5 h-full ${isOver ? 'bg-danger' : 'bg-black/10 dark:bg-white/10'}`}></div>
            
            <div className="flex justify-between items-center mb-4 pl-2">
              <h3 className="font-serif text-lg text-black dark:text-white font-bold">{cat.name}</h3>
              {isOver && <span className="bg-black dark:bg-white text-white dark:text-black text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest shadow">Over Limit</span>}
            </div>
            
            <div className="flex gap-4 items-end mb-4 pl-2">
              <div className="flex-1">
                <label className="block text-xs text-black/50 dark:text-white/50 mb-1 font-bold uppercase tracking-wider">Spent</label>
                <div className="text-xl font-mono tabular-nums text-black dark:text-white font-bold">₹{spent.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</div>
              </div>
              <div className="flex-1">
                <label className="block text-xs text-black/50 dark:text-white/50 mb-1 font-bold uppercase tracking-wider">Cap</label>
                <div className="relative">
                  <span className="absolute left-0 bottom-1 text-black dark:text-white font-serif text-sm">₹</span>
                  <input 
                    type="number" 
                    value={cat.monthlyCap}
                    onChange={(e) => onUpdateCategory(cat.id, { monthlyCap: Number(e.target.value) })}
                    className="w-full bg-transparent border-b-2 border-black/10 dark:border-white/10 py-1 pl-4 text-black dark:text-white font-mono font-bold focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="h-2 w-full bg-black/10 dark:bg-white/10 rounded-full overflow-hidden pl-2">
              <div 
                className="h-full rounded-full transition-all duration-500 ease-out"
                style={{ 
                  width: `${percent}%`,
                  backgroundColor: isOver ? '#ef4444' : (percent > 80 ? '#f59e0b' : '#888') 
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
