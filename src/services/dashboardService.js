import api from '../utils/api';

export const dashboardService = {
  getStats: (params = {}) => api.get('/dashboard/stats', { params }),
  
  getRevenueTrend: (params = {}) => api.get('/dashboard/revenue-trend', { params }),
  
  getExpenseBreakdown: (params = {}) => api.get('/dashboard/expense-breakdown', { params }),
};
