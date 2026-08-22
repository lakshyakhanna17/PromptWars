import { useState, useEffect } from 'react'
import { Plus, Bell } from 'lucide-react'
import { useLocalStorage } from './hooks/useLocalStorage'
import { SEED_CATEGORIES, SEED_TRANSACTIONS } from './data/seed'
import { BalanceHero } from './components/BalanceHero'
import { BudgetRings } from './components/BudgetRings'
import { TransactionList } from './components/TransactionList'
import { AddTransactionDrawer } from './components/AddTransactionDrawer'
import { BudgetsView } from './components/BudgetsView'
import { Sidebar } from './components/Sidebar'
import { SavingsGoal } from './components/SavingsGoal'
import { AnalyticsView } from './components/AnalyticsView'
import { TransactionsView } from './components/TransactionsView'
import { SettingsView } from './components/SettingsView'

function App() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [currentTab, setCurrentTab] = useState('dashboard')
  const [hasSeeded, setHasSeeded] = useLocalStorage('coffer_seeded_v7', false)
  const [categories, setCategories] = useLocalStorage('coffer_categories_v7', [])
  const [transactions, setTransactions] = useLocalStorage('coffer_transactions_v7', [])
  const [goal, setGoal] = useLocalStorage('coffer_goal', { name: 'Goa Trip 2026', target: 12000 })
  const [isDarkMode, setIsDarkMode] = useLocalStorage('coffer_dark_mode', true)

  useEffect(() => {
    if (!hasSeeded) {
      setCategories(SEED_CATEGORIES)
      setTransactions(SEED_TRANSACTIONS)
      setHasSeeded(true)
    }
  }, [hasSeeded, setCategories, setTransactions, setHasSeeded])

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDarkMode])

  const handleAddTransaction = (newTransaction) => {
    setTransactions(prev => [...prev, newTransaction])
  }

  const handleUpdateCategory = (id, updates) => {
    setCategories(prev => prev.map(cat => cat.id === id ? { ...cat, ...updates } : cat))
  }

  const fun = categories.find(c => c.id === 'fun');
  let funPercent = 0;
  if (fun) {
    const funSpent = transactions.filter(t => t.categoryId === 'fun' && t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
    funPercent = Math.round((funSpent / fun.monthlyCap) * 100);
  }

  const totalBalance = transactions.reduce((acc, t) => acc + (t.type === 'income' ? t.amount : -t.amount), 0);

  return (
    <div className="min-h-screen bg-white dark:bg-black flex font-sans text-black dark:text-white selection:bg-black/20 dark:selection:bg-white/20 transition-colors duration-300">
      
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} />

      <main className="flex-1 flex flex-col min-h-screen overflow-x-hidden pb-24 lg:pb-10">
        
        <header className="flex items-center justify-between p-6 lg:px-8 z-30">
          <div className="lg:hidden flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-black dark:bg-white flex items-center justify-center">
              <span className="text-white dark:text-black font-bold font-sans text-sm">CP</span>
            </div>
            <h1 className="text-xl font-sans text-black dark:text-white font-bold tracking-wide">Campus Piggy</h1>
          </div>
          <div className="hidden lg:block"></div>
          
          <div className="flex items-center gap-4">
            <button className="text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white transition-colors bg-black/[0.03] dark:bg-white/[0.03] hover:bg-black/10 dark:hover:bg-white/10 p-2.5 rounded-full border border-black/10 dark:border-white/10 hidden md:block">
              <Bell size={20} />
            </button>
            <button 
              onClick={() => setIsDrawerOpen(true)}
              className="flex items-center gap-2 text-sm font-bold tracking-wide text-white dark:text-black hover:opacity-80 transition-all bg-black dark:bg-white px-5 py-2.5 rounded-full shadow-md dark:shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            >
              <Plus size={18} strokeWidth={3} />
              Add Entry
            </button>
          </div>
        </header>
        
        <div className="px-6 lg:px-8 w-full max-w-7xl mx-auto mt-2">
          
          {currentTab === 'dashboard' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              
              <div className="lg:col-span-5 flex flex-col gap-8">
                <BalanceHero transactions={transactions} />
                <SavingsGoal balance={totalBalance} goal={goal} setGoal={setGoal} />
                
                <div className="bg-black/[0.03] dark:bg-white/[0.03] backdrop-blur-2xl border border-black/10 dark:border-white/10 rounded-2xl shadow-xl dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] p-6 relative overflow-hidden flex flex-col justify-center">
                   <div className="absolute top-0 left-0 w-1.5 h-full bg-black/10 dark:bg-white/10"></div>
                   <h3 className="text-lg font-serif text-black dark:text-white mb-2 font-bold text-center">Budget Health</h3>
                   <BudgetRings categories={categories} transactions={transactions} />
                </div>
              </div>

              <div className="lg:col-span-4">
                 <BudgetsView 
                    categories={categories} 
                    transactions={transactions} 
                    onUpdateCategory={handleUpdateCategory} 
                  />
              </div>

              <div className="lg:col-span-3 flex flex-col gap-6">
                
                {funPercent > 80 && (
                  <div className="p-4 bg-black/[0.03] dark:bg-white/[0.03] backdrop-blur-xl border border-black/10 dark:border-white/10 rounded-2xl text-sm text-black dark:text-white relative overflow-hidden shadow-xl dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
                     <div className="absolute top-0 left-0 w-1.5 h-full bg-danger"></div>
                     <span className="font-bold block mb-1 text-danger">⚠️ Over Budget!</span>
                     <span>You've used <b>{funPercent}%</b> of your Entertainment budget.</span>
                  </div>
                )}
                
                <div className="bg-black/[0.03] dark:bg-white/[0.03] backdrop-blur-2xl border border-black/10 dark:border-white/10 rounded-2xl shadow-xl dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] p-6 relative overflow-hidden h-full">
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-black/10 dark:bg-white/10"></div>
                  <TransactionList transactions={transactions} categories={categories} onViewAll={() => setCurrentTab('transactions')} />
                </div>
              </div>
              
            </div>
          )}

          {currentTab === 'analytics' && (
            <AnalyticsView transactions={transactions} categories={categories} />
          )}

          {currentTab === 'transactions' && (
            <TransactionsView transactions={transactions} categories={categories} />
          )}

          {currentTab === 'settings' && (
            <SettingsView isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
          )}
          
          {currentTab === 'goals' && (
            <div className="h-64 flex items-center justify-center border-2 border-dashed border-black/10 dark:border-white/10 rounded-2xl animate-in fade-in">
              <p className="text-black/50 dark:text-white/50 font-bold tracking-widest uppercase">Coming Soon</p>
            </div>
          )}

        </div>
      </main>

      <AddTransactionDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        categories={categories}
        onAdd={handleAddTransaction}
      />
    </div>
  )
}

export default App
