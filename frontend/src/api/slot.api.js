import api from './axios';

export const getSlots = () => api.get('/slots');
export const getSlotsByService = (serviceId) => api.get(`/slots/service/${serviceId}`);
export const createSlot = (data) => api.post('/slots', data);
export const updateSlot = (id, data) => api.put(`/slots/${id}`, data);
export const deleteSlot = (id) => api.delete(`/slots/${id}`);
