const API_BASE_URL = 'http://localhost:5000/api';

export const reportsService = {
  // Get dashboard statistics
  getStats: async (center = null) => {
    try {
      let url = `${API_BASE_URL}/dashboard/stats`;
      if (center) url += `?center=${center}`;

      const response = await fetch(url, {
        method: 'GET',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' }
      });
      const result = await response.json();
      console.log('Get stats:', result.data);
      return result.data || {};
    } catch (err) {
      console.error('Error fetching stats:', err);
      throw err;
    }
  },

  // Get revenue trend data
  getRevenueTrend: async (center = null) => {
    try {
      let url = `${API_BASE_URL}/dashboard/revenue-trend`;
      if (center) url += `?center=${center}`;

      const response = await fetch(url, {
        method: 'GET',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' }
      });
      const result = await response.json();
      console.log('Get revenue trend:', result.data);
      return Array.isArray(result.data) ? result.data : [];
    } catch (err) {
      console.error('Error fetching revenue trend:', err);
      throw err;
    }
  },

  // Generate monthly report
  getMonthlyReport: async (year, month, center = null) => {
    try {
      let url = `${API_BASE_URL}/dashboard/stats?year=${year}&month=${month}`;
      if (center) url += `&center=${center}`;

      const response = await fetch(url, {
        method: 'GET',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' }
      });
      const result = await response.json();
      return result.data || {};
    } catch (err) {
      console.error('Error fetching monthly report:', err);
      throw err;
    }
  },

  // Generate annual report
  getAnnualReport: async (year, center = null) => {
    try {
      let url = `${API_BASE_URL}/dashboard/stats?year=${year}`;
      if (center) url += `&center=${center}`;

      const response = await fetch(url, {
        method: 'GET',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' }
      });
      const result = await response.json();
      return result.data || {};
    } catch (err) {
      console.error('Error fetching annual report:', err);
      throw err;
    }
  },

  // Export report as CSV
  exportReport: async (type, year, month = null, center = null) => {
    try {
      let url = `${API_BASE_URL}/dashboard/export`;
      const params = new URLSearchParams({ type, year });
      if (month) params.append('month', month);
      if (center) params.append('center', center);
      if (params.toString()) url += '?' + params.toString();

      const response = await fetch(url, {
        method: 'GET',
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error('Failed to export report');
      }

      return response.blob();
    } catch (err) {
      console.error('Error exporting report:', err);
      throw err;
    }
  }
};
