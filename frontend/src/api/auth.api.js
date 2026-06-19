import api from './axios';

export const createProfile = (data) => api.post('/auth/profile', data);
export const getCurrentUser = () => api.get('/auth/me');
