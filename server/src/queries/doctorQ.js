const Doctor = require('../models/doctor');

const createDoctor = async (data) => Doctor.create(data);

const getDoctors = async ({ page = 1, limit = 50, data } = {}) => {
  const filter = {};
  if (data) filter.$or = [{ name: new RegExp(data, 'i') }, { specialty: new RegExp(data, 'i') }];
  const skip = (page - 1) * limit;
  const docs = await Doctor.find(filter).skip(skip).limit(limit).lean();
  const total = await Doctor.countDocuments(filter);
  return { docs, total, page, limit };
};

const getDoctorById = async (id) => Doctor.findById(id).lean();

const updateDoctor = async (id, data) => Doctor.findByIdAndUpdate(id, data, { new: true }).lean();

const deleteDoctor = async (id) => Doctor.findByIdAndDelete(id);

module.exports = {
  createDoctor,
  getDoctors,
  getDoctorById,
  updateDoctor,
  deleteDoctor
};
