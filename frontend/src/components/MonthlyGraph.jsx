import { useEffect, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { fetchMonthlyReport } from '../api';

export default function MonthlyGraph({ refreshTrigger }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadReport = async () => {
      try {
        const result = await fetchMonthlyReport();
        setData(result.data);
      } catch (error) {
        console.error('Failed to load monthly report:', error);
      } finally {
        setLoading(false);
      }
    };
    loadReport();
  }, [refreshTrigger]);

  if (loading) {
    return (
      <div className="glass-container animate-fade-in" style={{ animationDelay: '0.4s', height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p className="text-muted">Loading chart data...</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="glass-container animate-fade-in" style={{ animationDelay: '0.4s' }}>
        <h2>Monthly Trends</h2>
        <p className="text-muted" style={{ textAlign: 'center', padding: '2rem 0' }}>
          No data available for charts yet.
        </p>
      </div>
    );
  }

  return (
    <div className="glass-container animate-fade-in" style={{ animationDelay: '0.4s' }}>
      <h2>Monthly Trends</h2>
      
      <div style={{ width: '100%', height: 300, marginTop: '1.5rem' }}>
        <ResponsiveContainer>
          <BarChart
            data={data}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
            <XAxis dataKey="month" stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)' }} />
            <YAxis stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)' }} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--glass-border)', color: 'white', borderRadius: '0.5rem' }}
              itemStyle={{ color: 'white' }}
            />
            <Legend />
            <Bar dataKey="credits" name="Income" fill="var(--success)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="debits" name="Expenses" fill="var(--danger)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
