
import React, { useEffect, useState } from 'react';
import { createAppointment, getAppointmentById, updateAppointment } from '../../../Api/appointment';
import { getDoctors } from '../../../Api/doctor';
import { getPatient } from '../../../Api/patient';
import { useNavigate, useParams } from 'react-router-dom';

const AppointmentForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointment, setAppointment] = useState({
    doctorId: '',
    patientId: '',
    startTime: '',
    endTime: '',
    reason: ''
  });
  const [errors, setErrors] = useState({}); 

  useEffect(() => {
    getDoctors().then(res => setDoctors(res.data));
    getPatient().then(res => setPatients(res.data));
  }, []);

  useEffect(() => {
    if (id) {
      getAppointmentById(id).then(res => {
        setAppointment({
          doctorId: res.data.doctorId._id,
          patientId: res.data.patientId._id,
          startTime: res.data.startTime.slice(0,16),
          endTime: res.data.endTime.slice(0,16),
          reason: res.data.reason
        });
      });
    }
  }, [id]);

  const handleChange = (e) => setAppointment({ ...appointment, [e.target.name]: e.target.value });

  const validate = () => {
    const newErrors = {};
    if (!appointment.doctorId) newErrors.doctorId = 'Doctor is required';
    if (!appointment.patientId) newErrors.patientId = 'Patient is required';
    if (!appointment.startTime) newErrors.startTime = 'Start Time is required';
    if (!appointment.endTime) newErrors.endTime = 'End Time is required';
    if (appointment.startTime && appointment.endTime && new Date(appointment.endTime) < new Date(appointment.startTime)) {
      newErrors.endTime = 'End Time cannot be earlier than Start Time';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    if (id) await updateAppointment(id, appointment);
    else await createAppointment(appointment);
    navigate('/appointments');
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h2>{id ? 'Edit Appointment' : 'Add Appointment'}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Doctor:</label>
          <select name="doctorId" value={appointment.doctorId} onChange={handleChange} required>
            <option value="">Select Doctor</option>
            {doctors.map(d => <option key={d._id} value={d._id}>{d.name} ({d.specialty})</option>)}
          </select>
          {errors.doctorId && <p style={{ color: 'red' }}>{errors.doctorId}</p>}
        </div>

        <div>
          <label>Patient:</label>
          <select name="patientId" value={appointment.patientId} onChange={handleChange} required>
            <option value="">Select Patient</option>
            {patients.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
          </select>
          {errors.patientId && <p style={{ color: 'red' }}>{errors.patientId}</p>}
        </div>

        <div>
          <label>Start Time:</label>
          <input type="datetime-local" name="startTime" value={appointment.startTime} onChange={handleChange} required />
          {errors.startTime && <p style={{ color: 'red' }}>{errors.startTime}</p>}
        </div>

        <div>
          <label>End Time:</label>
          <input type="datetime-local" name="endTime" value={appointment.endTime} onChange={handleChange} required />
          {errors.endTime && <p style={{ color: 'red' }}>{errors.endTime}</p>}
        </div>

        <div>
          <label>Reason:</label>
          <input name="reason" value={appointment.reason} onChange={handleChange} />
        </div>

        <button type="submit">{id ? 'Update' : 'Create'}</button>
      </form>
    </div>
  );
};

export default AppointmentForm;
