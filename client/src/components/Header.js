import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => (
  <header style={{ padding: '1rem', background: '#f5f5f5' }}>
    <Link to="/doctors" style={{ marginRight: '1rem' }}>Doctors</Link>
    <Link to="/patients" style={{ marginRight: '1rem' }}>Patients</Link>
    <Link to="/appointments">Appointments</Link>
  </header>
);

export default Header;
