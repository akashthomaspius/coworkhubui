const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const bookingsService = {
  getAllBookings: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/bookings`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('accessToken')}` }
      });
      const result = await response.json();
      console.log('Get all bookings response:', result);
      return result.data || [];
    } catch (error) {
      console.error('Get bookings error:', error);
      throw error;
    }
  },

  getBooking: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/bookings/${id}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('accessToken')}` }
      });
      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error('Get booking error:', error);
      throw error;
    }
  },

  createBooking: async (data) => {
    try {
      const response = await fetch(`${API_BASE_URL}/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
        },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      console.log('Create booking response:', result);
      if (!response.ok) throw new Error(result.message || 'Failed to create booking');
      return result.data;
    } catch (error) {
      console.error('Create booking error:', error);
      throw error;
    }
  },

  updateBooking: async (id, data) => {
    try {
      const response = await fetch(`${API_BASE_URL}/bookings/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
        },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      console.log('Update booking response:', result);
      if (!response.ok) throw new Error(result.message || 'Failed to update booking');
      return result.data;
    } catch (error) {
      console.error('Update booking error:', error);
      throw error;
    }
  },

  deleteBooking: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/bookings/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('accessToken')}` }
      });
      const result = await response.json();
      console.log('Delete booking response:', result);
      if (!response.ok) throw new Error(result.message || 'Failed to delete booking');
      return result;
    } catch (error) {
      console.error('Delete booking error:', error);
      throw error;
    }
  }
};

export default bookingsService;
