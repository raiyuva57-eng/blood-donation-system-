import api from './api';

const stockService = {
  getAll: (params) => api.get('/stock', { params }),
  create: (data) => api.post('/stock', data),
  update: (id, data) => api.put(`/stock/${id}`, data),
  remove: (id) => api.delete(`/stock/${id}`)
};

export default stockService;