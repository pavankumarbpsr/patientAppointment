const appointmentController = (service) => {
  const createAppointment = async (req, res) => {
    const createAppointment = await service.createAppointment(req.body);
    res.status(201).json({ success: true, data: createAppointment });
  };

  const listAppointments = async (req, res) => {
    const options = {
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 50,
      doctorId: req.query.doctorId,
      patientId: req.query.patientId,
      date: req.query.date
    };
    const response = await service.listAppointments(options);
    res.status(200).json({ success: true, data: response.docs, meta: { total: response.total, page: response.page, limit: response.limit } });
  };

  const getAppointment = async (req, res) => {
    const appointmentList = await service.getAppointment(req.params.id);
    if (!appointmentList) return res.status(404).json({ success: false, error: { message: 'Appointment not found' } });
    res.status(200).json({ success: true, data: appointmentList });
  };

  const updateAppointment = async (req, res) => {
    const updated = await service.updateAppointment(req.params.id, req.body);
    res.status(200).json({ success: true, data: updated });
  };

  const deleteAppointment = async (req, res) => {
    await service.deleteAppointment(req.params.id);
    res.status(204).send();
  };

  return { createAppointment, listAppointments, getAppointment, updateAppointment, deleteAppointment };
};

module.exports = appointmentController;
