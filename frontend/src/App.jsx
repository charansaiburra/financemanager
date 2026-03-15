import React, { useState, useEffect } from 'react';
import { fetchTransactions } from './api';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import WeeklyReport from './components/WeeklyReport';
import MonthlyGraph from './components/MonthlyGraph';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const loadData = async () => {
    try {
      const data = await fetchTransactions();
      setTransactions(data);
    } catch (error) {
      console.error('Failed to load transactions:', error);
    }
  };

  useEffect(() => {
    loadData();
  }, [refreshTrigger]);

  const handleTransactionAdded = () => {
    // Increment trigger to refetch list and report
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="app-layout">
      <header className="dashboard-header animate-fade-in">
        <h1 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>
          Finance Flow
        </h1>
        <p className="text-muted">Track your wealth, purely and beautifully.</p>
      </header>

      <main style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <TransactionForm onTransactionAdded={handleTransactionAdded} />
        <WeeklyReport refreshTrigger={refreshTrigger} />
        <MonthlyGraph refreshTrigger={refreshTrigger} />
      </main>

      <aside>
        <TransactionList transactions={transactions} />
      </aside>
    </div>
  );
}

export default App;
