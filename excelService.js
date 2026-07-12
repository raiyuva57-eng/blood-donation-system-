import api from './api';

const excelService = {
  importExcel: (type, file) => {
    const formData = new FormData();
    formData.append('excelFile', file);
    return api.post(`/import-excel?type=${type}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  exportExcel: async (type) => {
    const response = await api.get(`/export-excel?type=${type}`, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${type}_export.xlsx`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  }
};

export default excelService;