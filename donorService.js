import api from './api';

const donorService = {
  getAll: (params) => api.get('/donors', { params }),
  getById: (id) => api.get(`/donors/${id}`),
  create: (data) => api.post('/donors', data),
  update: (id, data) => api.put(`/donors/${id}`, data),
  remove: (id) => api.delete(`/donors/${id}`)
};

export default donorService;