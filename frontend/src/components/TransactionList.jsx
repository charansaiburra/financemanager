export default function TransactionList({ transactions }) {
  return (
    <div className="glass-container animate-fade-in" style={{ animationDelay: '0.3s' }}>
      <h2>Recent Transactions</h2>
      
      {transactions.length === 0 ? (
        <p className="text-muted" style={{ textAlign: 'center', padding: '2rem 0' }}>
          No transactions yet. Add one above!
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
          {transactions.map((tx) => (
            <div 
              key={tx.id} 
              style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                padding: '1rem',
                background: 'rgba(15, 23, 42, 0.4)',
                borderRadius: '0.75rem',
                border: '1px solid rgba(255, 255, 255, 0.05)'
              }}
            >
              <div>
                <strong style={{ display: 'block', fontSize: '1.1rem' }}>{tx.description}</strong>
                <span className="text-muted" style={{ fontSize: '0.85rem' }}>
                  {new Date(tx.date).toLocaleDateString()}
                </span>
              </div>
              <div 
                style={{ fontSize: '1.25rem', fontWeight: 'bold' }}
                className={tx.type === 'credit' ? 'text-success' : 'text-danger'}
              >
                {tx.type === 'credit' ? '+' : '-'}${tx.amount.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
