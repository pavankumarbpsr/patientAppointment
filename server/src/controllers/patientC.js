const patientController = (service) => {
  const createPatient = async (req, res) => {
    const patient = await service.createPatient(req.body);
    res.status(201).json({ success: true, data: patient });
  };

  const listPatients = async (req, res) => {
    const options = { page: Number(req.query.page) || 1, limit: Number(req.query.limit) || 50, q: req.query.q };
    const response = await service.listPatients(options);
    res.json({ success: true, data: response.docs, meta: { total: response.total, page: response.page, limit: response.limit } });
  };

  const getPatient = async (req, res) => {
    const patients = await service.getPatient(req.params.id);
    if (!patients) return res.status(404).json({ success: false, error: { message: 'Patient not found' } });
    res.json({ success: true, data: patients });
  };

  const updatePatient = async (req, res) => {
    const updated = await service.updatePatient(req.params.id, req.body);
    res.json({ success: true, data: updated });
  };

  const deletePatient = async (req, res) => {
    await service.deletePatient(req.params.id);
    res.status(204).send();
  };

  return { createPatient, listPatients, getPatient, updatePatient, deletePatient };
};

module.exports = patientController;
