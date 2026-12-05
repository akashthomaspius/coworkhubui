import React from 'react';
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import '../../pages/dashboard/styles/dashboard.css';

const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#43e97b'];

const ExpenseBreakdownChart = ({ data }) => {
  // Ensure data is an array
  const chartData = Array.isArray(data) ? data : [];
  
  if (!chartData || chartData.length === 0) {
    return <div className="chart-empty">No data available</div>;
  }

  // Transform backend data to match Recharts format
  const transformedData = chartData.map(item => ({
    name: item.category || 'Unknown',
    amount: parseFloat(item.total) || 0,
    count: parseInt(item.count) || 0
  }));

  return (
    <div className="chart-container">
      <h3 className="chart-title">Expense Breakdown</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={transformedData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={(entry) => `${entry.name}: $${entry.amount.toLocaleString()}`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="amount"
          >
            {transformedData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExpenseBreakdownChart;



