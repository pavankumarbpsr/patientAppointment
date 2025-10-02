
const appointmentService = (queries) => {

  const createAppointment = async (data) => {
    
    if (!data.doctorId || !data.patientId || !data.startTime || !data.endTime) {
      const err = new Error('doctorId, patientId, startTime and endTime are required');
      err.statusCode = 400;
      throw err;
    }

    const start = new Date(data.startTime);
    const end = new Date(data.endTime);
    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      const err = new Error('Invalid date format');
      err.statusCode = 400;
      throw err;
    }
    if (start >= end) {
      const err = new Error('startTime must be before endTime');
      err.statusCode = 400;
      throw err;
    }

    
    const overlap = await queries.findOverlap(data.doctorId, start, end);
    if (overlap) {
      const err = new Error('Slot not available for this doctor (overlap)');
      err.statusCode = 409;
      throw err;
    }

    const appointment = await queries.createAppointment({
      doctorId: data.doctorId,
      patientId: data.patientId,
      startTime: start,
      endTime: end,
      reason: data.reason || ''
    });

    return appointment;
  };

  const listAppointments = (options) => queries.getAppointments(options);

  const getAppointment = (id) => queries.getAppointmentById(id);
  
  const updateAppointment = async (id, data) => {
    
    if (data.startTime || data.endTime) {
      const start = data.startTime ? new Date(data.startTime) : null;
      const end = data.endTime ? new Date(data.endTime) : null;
      if (start && end && start >= end) {
        const err = new Error('startTime must be before endTime');
        err.statusCode = 400;
        throw err;
      }
      if (start || end) {
        const appointment = await queries.getAppointmentById(id);
        const newStart = start || new Date(appointment.startTime);
        const newEnd = end || new Date(appointment.endTime);
        const overlap = await queries.findOverlap(appointment.doctorId, newStart, newEnd, id);
        if (overlap) {
          const err = new Error('Slot not available for this doctor (overlap)');
          err.statusCode = 409;
          throw err;
        }
      }
    }
    return queries.updateAppointment(id, data);
  };

  const deleteAppointment = (id) => queries.deleteAppointment(id);

  return { createAppointment, listAppointments, getAppointment, updateAppointment, deleteAppointment };
};

module.exports = appointmentService;
