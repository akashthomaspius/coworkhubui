import api from '../utils/api';

export const clientsService = {
  getAllClients: async (params = {}) => {
    const response = await api.get('/clients', { params });
    console.log('getAllClients raw response:', response);
    return response.data;
  },
  
  getClient: (id) => api.get(`/clients/${id}`),
  
  createClient: (data) => api.post('/clients', data),
  
  updateClient: (id, data) => api.put(`/clients/${id}`, data),
  
  deleteClient: (id) => api.delete(`/clients/${id}`),
};
