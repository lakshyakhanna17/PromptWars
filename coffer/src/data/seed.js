export const SEED_CATEGORIES = [
  { id: 'canteen', name: 'Cafes & Dining', color: '#999999', monthlyCap: 4000 }, 
  { id: 'travel', name: 'Transport', color: '#666666', monthlyCap: 1500 }, 
  { id: 'supplies', name: 'Academics & Supplies', color: '#444444', monthlyCap: 1000 }, 
  { id: 'fun', name: 'Entertainment', color: '#000000', monthlyCap: 2000 },
]

// Generate 30 days of realistic data with timestamps
const today = new Date();
const dates = Array.from({ length: 30 }, (_, i) => {
  const d = new Date(today);
  d.setDate(d.getDate() - (29 - i));
  return d;
});

const generateTransactions = () => {
  const tx = [];
  
  const getRandomTime = (date, hour) => {
    const d = new Date(date);
    d.setHours(hour + Math.floor(Math.random() * 2), Math.floor(Math.random() * 60));
    return d.toISOString();
  };
  
  const generateId = () => Math.random().toString(36).substring(2, 9);

  // Initial allowance 30 days ago at 10 AM
  tx.push({ id: generateId(), amount: 15000, type: 'income', categoryId: null, note: 'Monthly Allowance', date: getRandomTime(dates[0], 10) });
  
  dates.forEach((date, i) => {
    // Almost daily coffee in the morning
    if (i % 2 === 0) tx.push({ id: generateId(), amount: 120, type: 'expense', categoryId: 'canteen', note: 'Cold Coffee', date: getRandomTime(date, 9) });
    // Frequent transport in the afternoon
    if (i % 3 === 0) tx.push({ id: generateId(), amount: 80, type: 'expense', categoryId: 'travel', note: 'Cab to Campus', date: getRandomTime(date, 16) });
    // Weekend fun at night
    if (i % 7 === 5 || i % 7 === 6) {
       tx.push({ id: generateId(), amount: Math.floor(Math.random() * 800) + 300, type: 'expense', categoryId: 'fun', note: 'Weekend Event', date: getRandomTime(date, 20) });
    }
    // Occasional supplies at noon
    if (i === 10 || i === 20) {
       tx.push({ id: generateId(), amount: 450, type: 'expense', categoryId: 'supplies', note: 'Books/Printouts', date: getRandomTime(date, 12) });
    }
    // Random meals in the evening
    if (i % 5 === 0) tx.push({ id: generateId(), amount: 350, type: 'expense', categoryId: 'canteen', note: 'Dinner out', date: getRandomTime(date, 19) });
  });
  return tx;
};

export const SEED_TRANSACTIONS = generateTransactions();
