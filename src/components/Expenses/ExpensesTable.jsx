import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import '../../components/styles/expenses.css';

const ExpensesTable = ({ expenses, onEdit, onDelete }) => {
  const formatDate = (date) => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric'
    });
  };

  const formatAmount = (amount) => {
    return `$${parseFloat(amount).toFixed(2)}`;
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Rent': 'category-rent',
      'Utilities': 'category-utilities',
      'Internet': 'category-internet',
      'Maintenance': 'category-maintenance',
      'Salaries': 'category-salaries',
      'Marketing': 'category-marketing',
      'Supplies': 'category-supplies',
      'Insurance': 'category-insurance',
      'Other': 'category-other'
    };
    return colors[category] || 'category-other';
  };

  if (!Array.isArray(expenses) || expenses.length === 0) {
    return <div className="table-empty">No expenses to display</div>;
  }

  return (
    <div className="table-wrapper">
      <table className="expenses-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Description</th>
            <th>Amount</th>
            <th>Center</th>
            <th>Recurring</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id}>
              <td>{formatDate(expense.date)}</td>
              <td>
                <span className={`category-badge ${getCategoryColor(expense.category)}`}>
                  {expense.category}
                </span>
              </td>
              <td className="cell-description">{expense.description}</td>
              <td className="cell-amount">{formatAmount(expense.amount)}</td>
              <td>{expense.center?.name || '-'}</td>
              <td>
                <span className={`recurring-badge ${expense.recurring ? 'recurring-yes' : 'recurring-no'}`}>
                  {expense.recurring ? 'Yes' : 'No'}
                </span>
              </td>
              <td>
                <div className="cell-actions">
                  <button
                    className="btn btn-sm btn-secondary"
                    onClick={() => onEdit(expense)}
                    title="Edit expense"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => onDelete(expense)}
                    title="Delete expense"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExpensesTable;
