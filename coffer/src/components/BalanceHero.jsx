import React from 'react';
import { motion } from 'framer-motion';

export function BalanceHero({ transactions }) {
  const balance = transactions.reduce((acc, t) => {
    return acc + (t.type === 'income' ? t.amount : -t.amount);
  }, 0);

  const spentThisMonth = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const [displayValue, setDisplayValue] = React.useState(0);

  React.useEffect(() => {
    const duration = 1000;
    const steps = 60;
    const stepTime = Math.abs(Math.floor(duration / steps));
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      setDisplayValue(Math.floor((balance / steps) * currentStep));
      if (currentStep >= steps) {
        clearInterval(timer);
        setDisplayValue(balance);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [balance]);

  return (
    <div className="mb-8 p-6 bg-black/[0.03] dark:bg-white/[0.03] backdrop-blur-2xl border border-black/10 dark:border-white/10 rounded-2xl shadow-xl dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1.5 h-full bg-black/10 dark:bg-white/10"></div>
      <h2 className="text-sm font-medium text-black/50 dark:text-white/50 mb-1 uppercase tracking-widest">Total Balance</h2>
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-serif text-black dark:text-white tabular-nums mt-2"
      >
        ₹{displayValue.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
      </motion.div>
      <div className="mt-6 flex items-center gap-2 text-sm text-black/50 dark:text-white/50 font-mono bg-black/[0.03] dark:bg-white/[0.03] inline-block px-3 py-1 rounded-md border border-black/10 dark:border-white/10">
        <span>↳</span>
        <span>₹{spentThisMonth.toLocaleString('en-IN')} spent this month</span>
      </div>
    </div>
  );
}
