import React, { useState, useEffect } from 'react';
import { Plus, AlertCircle } from 'lucide-react';
import { expensesService } from '../../services/expensesService';
import { centersService } from '../../services/centersService';
import ExpensesTable from '../../components/Expenses/ExpensesTable';
import ExpenseForm from '../../components/Expenses/ExpenseForm';
import ConfirmDialog from '../../components/Common/ConfirmDialog';
import MainLayout from '../../components/Layout/MainLayout';
import '../../components/styles/expenses.css';

const ExpensesPage = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedExpense, setSelectedExpense] = useState(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [centers, setCenters] = useState([]);

  useEffect(() => {
    fetchExpenses();
    fetchCenters();
  }, []);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await expensesService.getAllExpenses();
      console.log('Expenses data received:', data);
      setExpenses(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error fetching expenses:', err);
      setError(err.message || 'Failed to load expenses');
      setExpenses([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCenters = async () => {
    try {
      const data = await centersService.getAllCenters();
      setCenters(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error fetching centers:', err);
    }
  };

  const handleCreate = async (formData) => {
    try {
      setError(null);
      await expensesService.createExpense(formData);
      setIsFormOpen(false);
      await fetchExpenses();
    } catch (err) {
      setError(err.message || 'Failed to create expense');
    }
  };

  const handleUpdate = async (formData) => {
    try {
      setError(null);
      await expensesService.updateExpense(selectedExpense.id, formData);
      setIsFormOpen(false);
      setSelectedExpense(null);
      await fetchExpenses();
    } catch (err) {
      setError(err.message || 'Failed to update expense');
    }
  };

  const handleDelete = async () => {
    try {
      setError(null);
      await expensesService.deleteExpense(selectedExpense.id);
      setIsDeleteDialogOpen(false);
      setSelectedExpense(null);
      await fetchExpenses();
    } catch (err) {
      setError(err.message || 'Failed to delete expense');
    }
  };

  const handleEditClick = (expense) => {
    setSelectedExpense(expense);
    setIsFormOpen(true);
  };

  const handleDeleteClick = (expense) => {
    setSelectedExpense(expense);
    setIsDeleteDialogOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setSelectedExpense(null);
  };

  const totalExpenses = expenses.reduce((sum, exp) => sum + (parseFloat(exp.amount) || 0), 0);

  return (
    <MainLayout>
      <div className="expenses-container">
        <div className="expenses-header">
          <div className="header-content">
            <h1>Expenses</h1>
            <p className="header-subtitle">Track and manage operational costs</p>
          </div>
          <button className="btn btn-primary" onClick={() => setIsFormOpen(true)}>
            <Plus size={20} />
            New Expense
          </button>
        </div>

        {error && (
          <div className="alert alert-error">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        {!loading && expenses.length > 0 && (
          <div className="expense-summary">
            <div className="summary-card">
              <span className="summary-label">Total Expenses</span>
              <span className="summary-amount">${totalExpenses.toFixed(2)}</span>
            </div>
            <div className="summary-card">
              <span className="summary-label">Entry Count</span>
              <span className="summary-amount">{expenses.length}</span>
            </div>
          </div>
        )}

        {loading ? (
          <div className="table-loading">Loading expenses...</div>
        ) : expenses.length === 0 ? (
          <div className="table-empty">No expenses found. Create one to get started!</div>
        ) : (
          <ExpensesTable
            expenses={expenses}
            onEdit={handleEditClick}
            onDelete={handleDeleteClick}
          />
        )}

        {isFormOpen && (
          <ExpenseForm
            isOpen={isFormOpen}
            expense={selectedExpense}
            centers={centers}
            onSubmit={selectedExpense ? handleUpdate : handleCreate}
            onCancel={handleCloseForm}
          />
        )}

        <ConfirmDialog
          isOpen={isDeleteDialogOpen}
          title="Delete Expense"
          message={`Are you sure you want to delete this "${selectedExpense?.category}" expense of $${selectedExpense?.amount}? This action cannot be undone.`}
          confirmText="Delete"
          cancelText="Cancel"
          isDangerous={true}
          onConfirm={handleDelete}
          onCancel={() => {
            setIsDeleteDialogOpen(false);
            setSelectedExpense(null);
          }}
        />
      </div>
    </MainLayout>
  );
};

export default ExpensesPage;
