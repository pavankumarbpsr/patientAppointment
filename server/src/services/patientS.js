const patientService = (queries) => {
  const createPatient = async (data) => {
    if (!data.name) {
      const err = new Error('name is required');
      err.statusCode = 400;
      throw err;
    }
    return queries.createPatient(data);
  };

  const listPatients = (opts) => queries.getPatients(opts);
  const getPatient = (id) => queries.getPatientById(id);
  const updatePatient = (id, data) => queries.updatePatient(id, data);
  const deletePatient = (id) => queries.deletePatient(id);

  return { createPatient, listPatients, getPatient, updatePatient, deletePatient };
};

module.exports = patientService;
