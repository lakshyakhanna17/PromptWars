import React, { useMemo } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  BarChart, Bar
} from 'recharts';

export function AnalyticsView({ transactions, categories }) {
  
  const dailyData = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const grouped = expenses.reduce((acc, curr) => {
      acc[curr.date.split('T')[0]] = (acc[curr.date.split('T')[0]] || 0) + curr.amount;
      return acc;
    }, {});
    const sortedDates = Object.keys(grouped).sort();
    return sortedDates.map(date => ({
      date: new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
      amount: grouped[date]
    }));
  }, [transactions]);

  const categoryData = useMemo(() => {
    return categories.map(cat => {
      const spent = transactions
        .filter(t => t.categoryId === cat.id && t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
      return {
        name: cat.name,
        spent
      };
    }).sort((a, b) => b.spent - a.spent); 
  }, [transactions, categories]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-black backdrop-blur-md border border-black/10 dark:border-white/10 p-3 rounded-xl shadow-xl">
          <p className="text-black/50 dark:text-white/50 text-xs font-bold uppercase mb-1">{label}</p>
          <p className="text-black dark:text-white font-mono text-lg font-bold">₹{payload[0].value.toLocaleString('en-IN')}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-serif text-black dark:text-white font-bold mb-1">Analytics</h2>
          <p className="text-black/50 dark:text-white/50 text-sm font-bold tracking-wide">30-Day Spending Overview</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 bg-black/[0.03] dark:bg-white/[0.03] backdrop-blur-2xl border border-black/10 dark:border-white/10 rounded-2xl shadow-xl dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] p-6 relative overflow-hidden">
          <h3 className="text-sm font-bold text-black/50 dark:text-white/50 mb-6 uppercase tracking-widest">Spending Trend</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="currentColor" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="currentColor" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.2)" vertical={false} />
                <XAxis dataKey="date" stroke="#888" tick={{fill: '#888', fontSize: 12}} tickLine={false} axisLine={false} />
                <YAxis stroke="#888" tick={{fill: '#888', fontSize: 12}} tickLine={false} axisLine={false} tickFormatter={(val) => `₹${val}`} />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="amount" 
                  stroke="currentColor" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorAmount)"
                  activeDot={{ r: 6, fill: 'transparent', stroke: 'currentColor', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-black/[0.03] dark:bg-white/[0.03] backdrop-blur-2xl border border-black/10 dark:border-white/10 rounded-2xl shadow-xl dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] p-6 relative overflow-hidden">
          <h3 className="text-sm font-bold text-black/50 dark:text-white/50 mb-6 uppercase tracking-widest">Top Categories</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.2)" horizontal={true} vertical={false} />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" stroke="#888" tick={{fill: 'currentColor', fontSize: 12}} tickLine={false} axisLine={false} width={100} />
                <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(128,128,128,0.1)'}} />
                <Bar dataKey="spent" fill="currentColor" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
