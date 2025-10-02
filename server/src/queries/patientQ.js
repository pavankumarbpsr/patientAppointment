const Patient = require('../models/patient');

const createPatient = async (data) => Patient.create(data);

const getPatients = async ({ page = 1, limit = 50, data } = {}) => {
  const filter = {};
  if (data) filter.name = new RegExp(data, 'i');
  const skip = (page - 1) * limit;
  const docs = await Patient.find(filter).skip(skip).limit(limit).lean();
  const total = await Patient.countDocuments(filter);
  return { docs, total, page, limit };
};

const getPatientById = async (id) => Patient.findById(id).lean();

const updatePatient = async (id, data) => Patient.findByIdAndUpdate(id, data, { new: true }).lean();

const deletePatient = async (id) => Patient.findByIdAndDelete(id);

module.exports = {
  createPatient,
  getPatients,
  getPatientById,
  updatePatient,
  deletePatient
};
