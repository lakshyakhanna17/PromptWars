import React, { useMemo } from 'react';
import { ResponsiveContainer, PolarAngleAxis, RadialBarChart, RadialBar, Tooltip } from 'recharts';

export function BudgetRings({ categories, transactions }) {
  
  const data = useMemo(() => {
    return categories.map(cat => {
      const spent = transactions
        .filter(t => t.categoryId === cat.id && t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
      
      const percent = Math.min((spent / cat.monthlyCap) * 100, 100);
      let color = '#888888'; 
      
      if (percent >= 100) {
        color = 'currentColor'; 
      } else if (percent >= 80) {
        color = '#f59e0b'; 
      } else {
        color = cat.color || '#888888'; 
      }

      return {
        name: cat.name,
        value: percent,
        fill: color,
        spent,
        cap: cat.monthlyCap
      };
    });
  }, [categories, transactions]);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const d = payload[0].payload;
      return (
        <div className="bg-white dark:bg-black p-3 rounded-xl shadow-xl border border-black/10 dark:border-white/10 z-50">
          <p className="text-sm font-bold text-black dark:text-white">{d.name}</p>
          <div className="flex items-center justify-between gap-4 mt-2">
            <span className="text-xs text-black/50 dark:text-white/50">Spent: <b className="text-black dark:text-white">₹{d.spent.toLocaleString()}</b></span>
            <span className="text-xs font-bold" style={{ color: d.fill }}>{d.value.toFixed(0)}%</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full flex flex-col items-center">
      <div className="h-56 w-full flex items-center justify-center bg-black/[0.03] dark:bg-white/[0.03] backdrop-blur-md rounded-full border border-black/10 dark:border-white/10 shadow-inner relative mb-4">
        <div className="absolute inset-0 m-auto w-16 h-16 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center bg-white/60 dark:bg-black/60 backdrop-blur-2xl shadow-md">
           <span className="font-serif text-black dark:text-white font-bold text-2xl opacity-50">₹</span>
        </div>
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart 
            cx="50%" 
            cy="50%" 
            innerRadius="35%" 
            outerRadius="100%" 
            barSize={8} 
            data={data}
            startAngle={90}
            endAngle={-270}
          >
            <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
            <RadialBar
              minAngle={15}
              background={{ fill: 'rgba(128,128,128,0.2)' }}
              clockWise={true}
              dataKey="value"
              cornerRadius={6}
            />
          </RadialBarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 px-2">
        {data.map(d => (
          <div key={d.name} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: d.fill }}></div>
            <span className="text-[10px] font-bold text-black/50 dark:text-white/50 uppercase tracking-wider">{d.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
