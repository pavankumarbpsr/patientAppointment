const doctorService = (queries) => {
  const createDoctor = async (data) => {
    if (!data.name || !data.specialty) {
      const err = new Error('name and specialty are required');
      err.statusCode = 400;
      throw err;
    }
    return queries.createDoctor(data);
  };

  const listDoctors = (opts) => queries.getDoctors(opts);
  const getDoctor = (id) => queries.getDoctorById(id);
  const updateDoctor = (id, data) => queries.updateDoctor(id, data);
  const deleteDoctor = (id) => queries.deleteDoctor(id);

  return { createDoctor, listDoctors, getDoctor, updateDoctor, deleteDoctor };
};

module.exports = doctorService;
