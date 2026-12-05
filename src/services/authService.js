import api from '../utils/api';

export const authService = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  
  register: (name, email, password) => api.post('/auth/register', { name, email, password }),
  
  logout: () => api.post('/auth/logout'),
  
  getMe: () => api.get('/auth/me'),
  
  changePassword: (currentPassword, newPassword) =>
    api.patch('/auth/change-password', { currentPassword, newPassword }),
  
  getUsers: () => api.get('/auth/users'),
  
  createUser: (data) => api.post('/auth/users', data),
  
  updateUser: (id, data) => api.patch(`/auth/users/${id}`, data),
  
  deleteUser: (id) => api.delete(`/auth/users/${id}`),
};
