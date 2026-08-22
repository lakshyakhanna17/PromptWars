import React, { useState } from 'react';
import { Target, Edit2, Check } from 'lucide-react';

export function SavingsGoal({ balance, goal, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(goal.name);
  const [editTarget, setEditTarget] = useState(goal.target);

  const handleSave = (e) => {
    e.preventDefault();
    if (editName && editTarget > 0) {
      onUpdate({ ...goal, name: editName, target: parseFloat(editTarget) });
      setIsEditing(false);
    }
  };

  if (isEditing) {
    return (
      <div className="p-6 bg-black/[0.03] dark:bg-white/[0.03] backdrop-blur-2xl border border-black/10 dark:border-white/10 rounded-2xl shadow-xl dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
        <h3 className="text-sm font-bold text-black/50 dark:text-white/50 uppercase tracking-widest mb-4">Set Savings Goal</h3>
        <form onSubmit={handleSave} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-bold text-black/50 dark:text-white/50 uppercase mb-1">Goal Name</label>
            <input 
              type="text" 
              value={editName}
              onChange={e => setEditName(e.target.value)}
              className="w-full bg-white dark:bg-black border border-black/10 dark:border-white/10 rounded-lg py-2 px-3 text-black dark:text-white focus:outline-none focus:border-black/50 dark:focus:border-white/50"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-black/50 dark:text-white/50 uppercase mb-1">Target Amount (₹)</label>
            <input 
              type="number" 
              value={editTarget}
              onChange={e => setEditTarget(e.target.value)}
              className="w-full bg-white dark:bg-black border border-black/10 dark:border-white/10 rounded-lg py-2 px-3 text-black dark:text-white focus:outline-none focus:border-black/50 dark:focus:border-white/50"
              required min="1"
            />
          </div>
          <div className="flex justify-end gap-2 mt-2">
            <button 
              type="button" 
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 text-sm font-bold text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="px-4 py-2 text-sm font-bold bg-black dark:bg-white text-white dark:text-black rounded-lg hover:opacity-80 shadow-md dark:shadow-[0_0_10px_rgba(255,255,255,0.2)]"
            >
              Save Goal
            </button>
          </div>
        </form>
      </div>
    );
  }

  const progress = Math.min((balance / goal.target) * 100, 100);

  return (
    <div className="p-6 bg-black/[0.03] dark:bg-white/[0.03] backdrop-blur-2xl border border-black/10 dark:border-white/10 rounded-2xl shadow-xl dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-black/[0.03] dark:bg-white/[0.03] rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
      
      <button 
        onClick={() => setIsEditing(true)}
        className="absolute top-4 right-4 text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white opacity-0 group-hover:opacity-100 transition-opacity z-20"
      >
        <Edit2 size={16} />
      </button>

      <div className="flex items-center justify-between mb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-black/[0.03] dark:bg-white/[0.03] flex items-center justify-center border border-black/10 dark:border-white/10">
            <Target size={20} className="text-black dark:text-white" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-black/50 dark:text-white/50 uppercase tracking-widest">Savings Goal</h3>
            <p className="font-serif text-lg text-black dark:text-white font-bold">{goal.name}</p>
          </div>
        </div>
        <div className="text-right pr-6">
          <p className="font-mono text-xl text-black dark:text-white font-bold">₹{goal.target.toLocaleString('en-IN')}</p>
          <p className="text-xs font-bold text-black/50 dark:text-white/50 uppercase tracking-wider">Target</p>
        </div>
      </div>

      <div className="relative z-10">
        <div className="flex justify-between text-xs font-bold text-black/50 dark:text-white/50 mb-2">
          <span>₹{balance.toLocaleString('en-IN')} Saved</span>
          <span>{progress.toFixed(0)}%</span>
        </div>
        <div className="h-3 w-full bg-black/[0.03] dark:bg-white/[0.03] rounded-full overflow-hidden shadow-inner border border-black/10 dark:border-white/10">
          <div 
            className="h-full bg-black dark:bg-white rounded-full transition-all duration-1000 ease-out shadow-md dark:shadow-[0_0_10px_rgba(255,255,255,0.2)]"
            style={{ width: `${progress}%` }}
          />
        </div>
        {progress >= 100 && (
          <p className="text-center mt-3 text-sm font-bold text-black dark:text-white drop-shadow-md dark:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] flex items-center justify-center gap-2">
            <Check size={16} className="text-positive" /> Goal Reached!
          </p>
        )}
      </div>
    </div>
  );
}
