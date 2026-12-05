import api from '../utils/api';

export const centersService = {
  getAllCenters: async (params = {}) => {
    const response = await api.get('/centers', { params });
    console.log('getAllCenters raw response:', response);
    return response.data;
  },
  
  getCenter: (id) => api.get(`/centers/${id}`),
  
  createCenter: (data) => api.post('/centers', data),
  
  updateCenter: (id, data) => api.put(`/centers/${id}`, data),
  
  deleteCenter: (id) => api.delete(`/centers/${id}`),
};
