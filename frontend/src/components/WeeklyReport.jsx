import { useEffect, useState } from 'react';
import { fetchWeeklyReport } from '../api';

export default function WeeklyReport({ refreshTrigger }) {
  const [report, setReport] = useState(null);

  useEffect(() => {
    const loadReport = async () => {
      try {
        const data = await fetchWeeklyReport();
        setReport(data);
      } catch (error) {
        console.error('Failed to load report:', error);
      }
    };
    loadReport();
  }, [refreshTrigger]);

  if (!report) return null;

  return (
    <div className="glass-container animate-fade-in" style={{ animationDelay: '0.2s' }}>
      <h2>Weekly Overview</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: '1.5rem' }}>
        
        <div style={{ textAlign: 'center', padding: '1rem', background: 'rgba(15,23,42,0.5)', borderRadius: '0.75rem' }}>
          <div className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Income</div>
          <div className="text-success" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
            ${report.total_credits.toFixed(2)}
          </div>
        </div>

        <div style={{ textAlign: 'center', padding: '1rem', background: 'rgba(15,23,42,0.5)', borderRadius: '0.75rem' }}>
          <div className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Expenses</div>
          <div className="text-danger" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
            ${report.total_debits.toFixed(2)}
          </div>
        </div>

        <div style={{ textAlign: 'center', padding: '1rem', background: 'rgba(15,23,42,0.5)', borderRadius: '0.75rem' }}>
          <div className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Balance</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: report.balance >= 0 ? 'var(--success)' : 'var(--danger)' }}>
            {report.balance >= 0 ? '+' : ''}${report.balance.toFixed(2)}
          </div>
        </div>

      </div>
    </div>
  );
}
