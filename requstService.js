import api from './api';

const requestService = {
  getAll: (params) => api.get('/requests', { params }),
  getById: (id) => api.get(`/requests/${id}`),
  create: (data) => api.post('/requests', data),
  update: (id, data) => api.put(`/requests/${id}`, data),
  remove: (id) => api.delete(`/requests/${id}`)
};

export default requestService;