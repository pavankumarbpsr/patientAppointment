const Appointment = require('../models/appointment');

const createAppointment = async (data) => Appointment.create(data);

const getAppointments = async ({ page = 1, limit = 50, doctorId, patientId, date } = {}) => {
  const filter = {};
  if (doctorId) filter.doctorId = doctorId;
  if (patientId) filter.patientId = patientId;
  if (date) {
    const start = new Date(date);
    start.setHours(0,0,0,0);
    const end = new Date(date);
    end.setHours(23,59,59,999);
    filter.startTime = { $gte: start, $lte: end };
  }
  const skip = (page - 1) * limit;
  const docs = await Appointment.find(filter)
    .populate('doctorId', 'name specialty')
    .populate('patientId', 'name age')
    .skip(skip)
    .limit(limit)
    .lean();
  const total = await Appointment.countDocuments(filter);
  return { docs, total, page, limit };
};

const getAppointmentById = async (id) =>
  Appointment.findById(id)
    .populate('doctorId', 'name specialty')
    .populate('patientId', 'name age')
    .lean();

const updateAppointment = async (id, data) => Appointment.findByIdAndUpdate(id, data, { new: true }).lean();

const deleteAppointment = async (id) => Appointment.findByIdAndDelete(id);

const findOverlap = async (doctorId, newStart, newEnd, excludeId = null) => {
  const filter = {
    doctorId,
    $and: [
      { startTime: { $lt: new Date(newEnd) } },
      { endTime: { $gt: new Date(newStart) } }
    ]
  };
  if (excludeId) filter._id = { $ne: excludeId };
  return Appointment.findOne(filter).lean();
};

module.exports = {
  createAppointment,
  getAppointments,
  getAppointmentById,
  updateAppointment,
  deleteAppointment,
  findOverlap
};
