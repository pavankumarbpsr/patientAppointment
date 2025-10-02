import React, { useEffect, useState } from 'react';
import { getDoctors, deleteDoctor } from '../../../Api/doctor';
import { Link } from 'react-router-dom';

const DoctorList = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDoctors = async () => {
    setLoading(true);
    try {
      const res = await getDoctors();
      setDoctors(res.data);
    } catch (e) {
      alert('Error fetching doctors');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this doctor?')) return;
    await deleteDoctor(id);
    fetchDoctors();
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ padding: '1rem' }}>
      <h2>Doctors</h2>
      <Link to="/doctors/new">Add Doctor</Link>
      <table border="1" cellPadding="5" style={{ marginTop: '1rem' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Specialty</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map(d => (
            <tr key={d._id}>
              <td>{d.name}</td>
              <td>{d.specialty}</td>
              <td>{d.phone}</td>
              <td>{d.email}</td>
              <td>
                <Link to={`/doctors/edit/${d._id}`}>Edit</Link> | 
                <button onClick={() => handleDelete(d._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DoctorList;
