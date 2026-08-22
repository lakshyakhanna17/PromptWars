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
  const [goals, setGoals] = useLocalStorage('coffer_goals_v1', [
    { id: '1', name: 'Goa Trip 2026', target: 12000 },
    { id: '2', name: 'MacBook Pro', target: 150000 }
  ])
  const [isDarkMode, setIsDarkMode] = useLocalStorage('coffer_dark_mode', true)
  
  const [showNotifications, setShowNotifications] = useState(false)
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Budget Alert', message: 'You are close to your Entertainment limit.', time: '2m ago', read: false },
    { id: 2, title: 'Goal Update', message: 'You saved ₹1,500 this week! Keep it up.', time: '1h ago', read: false },
    { id: 3, title: 'System', message: 'Welcome to Campus Piggy Premium!', time: '1d ago', read: true }
  ])

  const unreadCount = notifications.filter(n => !n.read).length;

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

  const handleUpdateGoal = (updatedGoal) => {
    setGoals(prev => prev.map(g => g.id === updatedGoal.id ? updatedGoal : g))
  }

  const handleAddGoal = () => {
    setGoals(prev => [...prev, { 
      id: Math.random().toString(36).substring(2, 9), 
      name: 'New Goal', 
      target: 5000 
    }])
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
            <div className="relative hidden md:block">
              <button 
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  if (unreadCount > 0) {
                    setNotifications(notifications.map(n => ({...n, read: true})));
                  }
                }}
                className="relative text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white transition-colors bg-black/[0.03] dark:bg-white/[0.03] hover:bg-black/10 dark:hover:bg-white/10 p-2.5 rounded-full border border-black/10 dark:border-white/10"
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-danger rounded-full border-2 border-white dark:border-black shadow-sm"></span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute top-12 right-0 w-80 bg-white/95 dark:bg-black/95 backdrop-blur-3xl border border-black/10 dark:border-white/10 rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.4)] z-50 overflow-hidden animate-in fade-in slide-in-from-top-2">
                  <div className="p-4 border-b border-black/10 dark:border-white/10 flex justify-between items-center">
                    <h3 className="font-bold text-black dark:text-white">Notifications</h3>
                    {unreadCount === 0 && <span className="text-xs font-bold text-black/50 dark:text-white/50 uppercase tracking-wider">All Caught Up</span>}
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.map(n => (
                      <div key={n.id} className={`p-4 border-b border-black/5 dark:border-white/5 hover:bg-black/[0.03] dark:hover:bg-white/[0.03] transition-colors cursor-pointer`}>
                        <div className="flex justify-between items-start mb-1">
                          <span className="text-xs font-bold uppercase tracking-wider text-black/50 dark:text-white/50 flex items-center gap-1.5">
                            {!n.read && <span className="w-1.5 h-1.5 bg-danger rounded-full inline-block"></span>}
                            {n.title}
                          </span>
                          <span className="text-[10px] text-black/40 dark:text-white/40 font-mono">{n.time}</span>
                        </div>
                        <p className="text-sm text-black dark:text-white font-medium mt-1">{n.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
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
                {goals.length > 0 && (
                  <SavingsGoal balance={totalBalance} goal={goals[0]} onUpdate={handleUpdateGoal} />
                )}
                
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
            <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-serif text-black dark:text-white font-bold mb-1">Savings Goals</h2>
                  <p className="text-black/50 dark:text-white/50 text-sm font-bold tracking-wide">Track your dreams</p>
                </div>
                <button 
                  onClick={handleAddGoal}
                  className="flex items-center gap-2 text-sm font-bold tracking-wide text-white dark:text-black hover:opacity-80 transition-all bg-black dark:bg-white px-5 py-2.5 rounded-full shadow-md dark:shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                >
                  <Plus size={18} strokeWidth={3} />
                  Add Goal
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {goals.map(g => (
                  <SavingsGoal key={g.id} balance={totalBalance} goal={g} onUpdate={handleUpdateGoal} />
                ))}
                {goals.length === 0 && (
                  <div className="col-span-full h-48 flex items-center justify-center border-2 border-dashed border-black/10 dark:border-white/10 rounded-2xl">
                    <p className="text-black/50 dark:text-white/50 font-bold tracking-widest uppercase">No goals set</p>
                  </div>
                )}
              </div>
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
