const API_BASE_URL = 'http://localhost:5000/api';

export const usersService = {
  // Get all users
  getAllUsers: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/users`, {
        method: 'GET',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' }
      });
      const result = await response.json();
      console.log('Get all users:', result.data);
      return result.data || [];
    } catch (err) {
      console.error('Error fetching users:', err);
      throw err;
    }
  },

  // Get user by ID
  getUser: async (userId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/users/${userId}`, {
        method: 'GET',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' }
      });
      const result = await response.json();
      return result.data;
    } catch (err) {
      console.error('Error fetching user:', err);
      throw err;
    }
  },

  // Create new user
  createUser: async (userData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/users`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || 'Failed to create user');
      }
      console.log('Created user:', result.data);
      return result.data;
    } catch (err) {
      console.error('Error creating user:', err);
      throw err;
    }
  },

  // Update user
  updateUser: async (userId, userData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/users/${userId}`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || 'Failed to update user');
      }
      console.log('Updated user:', result.data);
      return result.data;
    } catch (err) {
      console.error('Error updating user:', err);
      throw err;
    }
  },

  // Delete user
  deleteUser: async (userId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/users/${userId}`, {
        method: 'DELETE',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' }
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || 'Failed to delete user');
      }
      console.log('Deleted user:', userId);
      return result;
    } catch (err) {
      console.error('Error deleting user:', err);
      throw err;
    }
  }
};
