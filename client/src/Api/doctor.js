import Api from './axios';

export const getDoctors = (params) => Api.get('/doctors', { params }).then(res => res.data);
export const getDoctorById = (id) => Api.get(`/doctors/${id}`).then(res => res.data);
export const createDoctor = (data) => Api.post('/doctors', data).then(res => res.data);
export const updateDoctor = (id, data) => Api.put(`/doctors/${id}`, data).then(res => res.data);
export const deleteDoctor = (id) => Api.delete(`/doctors/${id}`).then(res => res.data);
