const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const seatsService = {
  getAllSeats: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/seats`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('accessToken')}` }
      });
      const result = await response.json();
      console.log('Get all seats response:', result);
      return result.data || [];
    } catch (error) {
      console.error('Get seats error:', error);
      throw error;
    }
  },

  getSeat: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/seats/${id}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('accessToken')}` }
      });
      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error('Get seat error:', error);
      throw error;
    }
  },

  createSeat: async (data) => {
    try {
      const response = await fetch(`${API_BASE_URL}/seats`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
        },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      console.log('Create seat response:', result);
      if (!response.ok) throw new Error(result.message || 'Failed to create seat');
      return result.data;
    } catch (error) {
      console.error('Create seat error:', error);
      throw error;
    }
  },

  updateSeat: async (id, data) => {
    try {
      const response = await fetch(`${API_BASE_URL}/seats/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
        },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      console.log('Update seat response:', result);
      if (!response.ok) throw new Error(result.message || 'Failed to update seat');
      return result.data;
    } catch (error) {
      console.error('Update seat error:', error);
      throw error;
    }
  },

  deleteSeat: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/seats/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('accessToken')}` }
      });
      const result = await response.json();
      console.log('Delete seat response:', result);
      if (!response.ok) throw new Error(result.message || 'Failed to delete seat');
      return result;
    } catch (error) {
      console.error('Delete seat error:', error);
      throw error;
    }
  }
};

export default seatsService;
