const doctorController = (service) => {
  const createDoctor = async (req, res) => {
    const doctor = await service.createDoctor(req.body);
    res.status(201).json({ success: true, data: doctor });
  };

  const listDoctors = async (req, res) => {
    const options = { page: Number(req.query.page) || 1, limit: Number(req.query.limit) || 50, q: req.query.q };
    const result = await service.listDoctors(options);
    res.status(200).json({ success: true, data: result.docs, meta: { total: result.total, page: result.page, limit: result.limit } });
  };

  const getDoctor = async (req, res) => {
    const doctor = await service.getDoctor(req.params.id);
    if (!doctor) return res.status(404).json({ success: false, error: { message: 'Doctor not found' } });
    res.status(200).json({ success: true, data: doctor });
  };

  const updateDoctor = async (req, res) => {
    const updated = await service.updateDoctor(req.params.id, req.body);
    res.status(200).json({ success: true, data: updated });
  };

  const deleteDoctor = async (req, res) => {
    await service.deleteDoctor(req.params.id);
    res.status(204).send();
  };

  return { createDoctor, listDoctors, getDoctor, updateDoctor, deleteDoctor };
};

module.exports = doctorController;
