import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import '../../components/styles/expenses.css';

const ExpenseForm = ({ isOpen, expense, centers, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    category: 'Other',
    amount: '',
    date: '',
    description: '',
    centerId: '',
    recurring: false
  });

  const [errors, setErrors] = useState({});

  const categories = [
    'Rent', 'Utilities', 'Internet', 'Maintenance', 'Salaries',
    'Marketing', 'Supplies', 'Insurance', 'Other'
  ];

  useEffect(() => {
    if (expense) {
      setFormData({
        category: expense.category || 'Other',
        amount: expense.amount || '',
        date: expense.date ? expense.date.split('T')[0] : '',
        description: expense.description || '',
        centerId: expense.centerId || '',
        recurring: expense.recurring || false
      });
    } else {
      const today = new Date().toISOString().split('T')[0];
      setFormData({
        category: 'Other',
        amount: '',
        date: today,
        description: '',
        centerId: '',
        recurring: false
      });
    }
    setErrors({});
  }, [expense, isOpen]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : (name === 'amount' ? value : value)
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.amount || formData.amount <= 0) newErrors.amount = 'Valid amount is required';
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.centerId) newErrors.centerId = 'Center is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit({
        ...formData,
        amount: parseFloat(formData.amount)
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{expense ? 'Edit Expense' : 'New Expense'}</h2>
          <button className="modal-close" onClick={onCancel}>
            <X size={24} />
          </button>
        </div>

        <form className="expense-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category <span className="required">*</span></label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={errors.category ? 'input-error' : ''}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.category && <span className="error-message">{errors.category}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="centerId">Center <span className="required">*</span></label>
              <select
                id="centerId"
                name="centerId"
                value={formData.centerId}
                onChange={handleChange}
                className={errors.centerId ? 'input-error' : ''}
              >
                <option value="">Select a center</option>
                {centers.map(center => (
                  <option key={center.id} value={center.id}>
                    {center.name}
                  </option>
                ))}
              </select>
              {errors.centerId && <span className="error-message">{errors.centerId}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="amount">Amount <span className="required">*</span></label>
              <input
                type="number"
                id="amount"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                className={errors.amount ? 'input-error' : ''}
                placeholder="0.00"
                step="0.01"
                min="0"
              />
              {errors.amount && <span className="error-message">{errors.amount}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="date">Date <span className="required">*</span></label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className={errors.date ? 'input-error' : ''}
              />
              {errors.date && <span className="error-message">{errors.date}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description <span className="required">*</span></label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className={errors.description ? 'input-error' : 'form-textarea'}
              placeholder="Describe the expense..."
              rows="3"
            />
            {errors.description && <span className="error-message">{errors.description}</span>}
          </div>

          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                name="recurring"
                checked={formData.recurring}
                onChange={handleChange}
              />
              <span>This is a recurring expense</span>
            </label>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {expense ? 'Update Expense' : 'Create Expense'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ExpenseForm;
