const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export const fetchTransactions = async () => {
  const response = await fetch(`${API_BASE_URL}/transactions/`);
  if (!response.ok) throw new Error('Failed to fetch transactions');
  return response.json();
};

export const fetchWeeklyReport = async () => {
  const response = await fetch(`${API_BASE_URL}/reports/weekly/`);
  if (!response.ok) throw new Error('Failed to fetch weekly report');
  return response.json();
};

export const fetchMonthlyReport = async () => {
  const response = await fetch(`${API_BASE_URL}/reports/monthly/`);
  if (!response.ok) throw new Error('Failed to fetch monthly report');
  return response.json();
};

export const createTransaction = async (transaction) => {
  const response = await fetch(`${API_BASE_URL}/transactions/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(transaction),
  });
  if (!response.ok) throw new Error('Failed to create transaction');
  return response.json();
};
