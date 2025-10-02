import Api from './axios';

export const getAppointment = (params) => Api.get('/appointments', { params }).then(res => res.data);
export const getAppointmentById = (id) => Api.get(`/appointments/${id}`).then(res => res.data);
export const createAppointment = (data) => Api.post('/appointments', data).then(res => res.data);
export const updateAppointment = (id, data) => Api.put(`/appointments/${id}`, data).then(res => res.data);
export const deleteAppointment = (id) => Api.delete(`/appointments/${id}`).then(res => res.data);
