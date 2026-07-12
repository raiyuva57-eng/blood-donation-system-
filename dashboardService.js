import api from './api';

const dashboardService = {
  getStats: () => api.get('/dashboard/stats'),
  getMonthlyDonations: () => api.get('/dashboard/charts/monthly-donations'),
  getBloodGroupDistribution: () => api.get('/dashboard/charts/blood-group-distribution'),
  getBloodAvailability: () => api.get('/dashboard/charts/blood-availability'),
  getRequestsChart: () => api.get('/dashboard/charts/blood-requests'),
  getUserRegistrations: () => api.get('/dashboard/charts/user-registrations'),
  getRecentActivity: () => api.get('/dashboard/recent')
};

export default dashboardService;