import React, { useEffect, useState } from 'react';
import { getAppointment, deleteAppointment } from '../../../Api/appointment';
import { Link } from 'react-router-dom';

const AppointmentList = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const res = await getAppointment();
      setAppointments(res.data);
    } catch (e) {
      alert('Error fetching appointments');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this appointment?')) return;
    await deleteAppointment(id);
    fetchAppointments();
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ padding: '1rem' }}>
      <h2>Appointments</h2>
      <Link to="/appointments/new">Add Appointment</Link>
      <table border="1" cellPadding="5" style={{ marginTop: '1rem' }}>
        <thead>
          <tr>
            <th>Doctor</th>
            <th>Patient</th>
            <th>Start Time</th>
            <th>End Time</th>
            <th>Reason</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map(a => (
            <tr key={a._id}>
              <td>{a.doctorId?.name}</td>
              <td>{a.patientId?.name}</td>
              <td>{new Date(a.startTime).toLocaleString()}</td>
              <td>{new Date(a.endTime).toLocaleString()}</td>
              <td>{a.reason}</td>
              <td>{a.status}</td>
              <td>
                <Link to={`/appointments/edit/${a._id}`}>Edit</Link> | 
                <button onClick={() => handleDelete(a._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AppointmentList;
