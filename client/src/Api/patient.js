import Api from './axios';

export const getPatient = (params) => Api.get('/patients', { params }).then(res => res.data);
export const getPatientById = (id) => Api.get(`/patients/${id}`).then(res => res.data);
export const createPatient = (data) => Api.post('/patients', data).then(res => res.data);
export const updatePatient = (id, data) => Api.put(`/patients/${id}`, data).then(res => res.data);
export const deletePatient = (id) => Api.delete(`/patients/${id}`).then(res => res.data);
