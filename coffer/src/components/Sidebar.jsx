import React from 'react';
import { LayoutDashboard, LineChart, Target, Settings, Menu } from 'lucide-react';

export function Sidebar({ currentTab, setCurrentTab }) {
  const tabs = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'transactions', icon: Menu, label: 'Transactions' },
    { id: 'analytics', icon: LineChart, label: 'Analytics' },
    { id: 'goals', icon: Target, label: 'Goals' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <>
      <aside className="hidden lg:flex flex-col w-64 h-[calc(100vh-3rem)] sticky top-6 bg-black/[0.03] dark:bg-white/[0.03] backdrop-blur-2xl border border-black/10 dark:border-white/10 rounded-2xl p-6 shadow-xl dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] ml-6">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-8 h-8 rounded-full bg-black dark:bg-white flex items-center justify-center">
            <span className="text-white dark:text-black font-bold font-sans text-sm">CP</span>
          </div>
          <h1 className="text-xl font-sans text-black dark:text-white font-bold tracking-wide">Campus Piggy</h1>
        </div>

        <nav className="flex flex-col gap-2 flex-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id)}
                className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all font-bold ${
                  isActive
                    ? 'bg-black dark:bg-white text-white dark:text-black shadow-md dark:shadow-[0_0_15px_rgba(255,255,255,0.2)]'
                    : 'text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white hover:bg-black/[0.03] dark:hover:bg-white/[0.03]'
                }`}
              >
                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                {tab.label}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto pt-6 border-t border-black/10 dark:border-white/10">
          <div className="flex items-center gap-3 text-black dark:text-white">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=transparent" alt="Avatar" className="w-10 h-10 rounded-full bg-black/[0.03] dark:bg-white/[0.03] border border-black/10 dark:border-white/10" />
            <div className="text-sm">
              <p className="font-bold">Student User</p>
              <p className="text-xs text-black/50 dark:text-white/50">Premium Plan</p>
            </div>
          </div>
        </div>
      </aside>

      <nav className="lg:hidden fixed bottom-4 left-4 right-4 bg-white/80 dark:bg-black/80 backdrop-blur-2xl border border-black/10 dark:border-white/10 rounded-2xl flex justify-around p-3 z-40 shadow-xl dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id)}
              className={`p-3 rounded-xl transition-all ${
                isActive
                  ? 'bg-black dark:bg-white text-white dark:text-black shadow-md dark:shadow-[0_0_10px_rgba(255,255,255,0.2)]'
                  : 'text-black/50 dark:text-white/50'
              }`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
            </button>
          );
        })}
      </nav>
    </>
  );
}
