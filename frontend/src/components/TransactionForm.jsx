import { useState } from 'react';
import { createTransaction } from '../api';

export default function TransactionForm({ onTransactionAdded }) {
  const [type, setType] = useState('debit');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!amount || !description) return;
    
    setLoading(true);
    try {
      await createTransaction({
        type,
        amount: parseFloat(amount),
        description
      });
      setAmount('');
      setDescription('');
      onTransactionAdded(); // Refetch data
    } catch (error) {
      console.error('Error creating transaction:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-container animate-fade-in" style={{ animationDelay: '0.1s' }}>
      <h2 style={{ marginBottom: '1.5rem' }}>Add Transaction</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label className="input-label">Type</label>
          <select 
            className="input-field" 
            value={type} 
            onChange={(e) => setType(e.target.value)}
          >
            <option value="debit">Debit (Expense)</option>
            <option value="credit">Credit (Income)</option>
          </select>
        </div>
        
        <div className="input-group">
          <label className="input-label">Amount</label>
          <input 
            type="number" 
            step="0.01"
            className="input-field" 
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label className="input-label">Description</label>
          <input 
            type="text" 
            className="input-field" 
            placeholder="e.g. Groceries"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
          {loading ? 'Adding...' : 'Add Transaction'}
        </button>
      </form>
    </div>
  );
}
