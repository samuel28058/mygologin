import axiosClient from './axiosClient';

export const authAPI = {
  register: (data) => axiosClient.post('/auth/register', data),
  login: (data) => axiosClient.post('/auth/login', data),
  logout: () => axiosClient.post('/auth/logout'),
  refresh: () => axiosClient.post('/auth/refresh')
};

export const profileAPI = {
  getAll: () => axiosClient.get('/profiles'),
  getById: (id) => axiosClient.get(`/profiles/${id}`),
  create: (data) => axiosClient.post('/profiles', data),
  update: (id, data) => axiosClient.put(`/profiles/${id}`, data),
  delete: (id) => axiosClient.delete(`/profiles/${id}`)
};

