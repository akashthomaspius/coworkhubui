const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const expensesService = {
  getAllExpenses: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/expenses`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('accessToken')}` }
      });
      const result = await response.json();
      console.log('Get all expenses response:', result);
      return result.data || [];
    } catch (error) {
      console.error('Get expenses error:', error);
      throw error;
    }
  },

  getExpense: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/expenses/${id}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('accessToken')}` }
      });
      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error('Get expense error:', error);
      throw error;
    }
  },

  createExpense: async (data) => {
    try {
      const response = await fetch(`${API_BASE_URL}/expenses`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
        },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      console.log('Create expense response:', result);
      if (!response.ok) throw new Error(result.message || 'Failed to create expense');
      return result.data;
    } catch (error) {
      console.error('Create expense error:', error);
      throw error;
    }
  },

  updateExpense: async (id, data) => {
    try {
      const response = await fetch(`${API_BASE_URL}/expenses/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
        },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      console.log('Update expense response:', result);
      if (!response.ok) throw new Error(result.message || 'Failed to update expense');
      return result.data;
    } catch (error) {
      console.error('Update expense error:', error);
      throw error;
    }
  },

  deleteExpense: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/expenses/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('accessToken')}` }
      });
      const result = await response.json();
      console.log('Delete expense response:', result);
      if (!response.ok) throw new Error(result.message || 'Failed to delete expense');
      return result;
    } catch (error) {
      console.error('Delete expense error:', error);
      throw error;
    }
  }
};

export default expensesService;
