import React from 'react';
import { Moon, Sun, Monitor } from 'lucide-react';

export function SettingsView({ isDarkMode, setIsDarkMode }) {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-3xl font-serif text-black dark:text-white font-bold mb-1">Settings</h2>
        <p className="text-black/50 dark:text-white/50 text-sm font-bold tracking-wide">Manage your preferences</p>
      </div>

      <div className="bg-black/[0.03] dark:bg-white/[0.03] backdrop-blur-2xl border border-black/10 dark:border-white/10 rounded-2xl shadow-xl dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] p-6">
        <h3 className="text-sm font-bold text-black/50 dark:text-white/50 uppercase tracking-widest mb-6">Appearance</h3>
        
        <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-6">
          <div>
            <p className="font-bold text-black dark:text-white">Dark Mode</p>
            <p className="text-sm text-black/50 dark:text-white/50">Switch between light and dark themes</p>
          </div>
          <div className="flex bg-black/10 dark:bg-white/10 rounded-lg p-1 border border-black/10 dark:border-white/10">
            <button 
              onClick={() => setIsDarkMode(false)}
              className={`p-2 rounded-md transition-all flex items-center gap-2 ${!isDarkMode ? 'bg-white shadow text-black' : 'text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white'}`}
            >
              <Sun size={16} /> <span className="text-sm font-bold hidden sm:block">Light</span>
            </button>
            <button 
              onClick={() => setIsDarkMode(true)}
              className={`p-2 rounded-md transition-all flex items-center gap-2 ${isDarkMode ? 'bg-black shadow border border-white/20 text-white' : 'text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white'}`}
            >
              <Moon size={16} /> <span className="text-sm font-bold hidden sm:block">Dark</span>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between pt-6">
          <div>
            <p className="font-bold text-black dark:text-white">Danger Zone</p>
            <p className="text-sm text-black/50 dark:text-white/50">Wipe all data and reset to demo mode</p>
          </div>
          <button 
            onClick={() => {
              localStorage.clear();
              window.location.reload();
            }}
            className="bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-colors border border-red-500/20 rounded-lg py-2 px-4 font-bold outline-none"
          >
            Reset App Data
          </button>
        </div>
      </div>
    </div>
  );
}
