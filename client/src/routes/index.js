import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Loader from '../components/Loader';

const DoctorList = lazy(() => import('../components/modules/Doctors/DoctorList'));
const DoctorForm = lazy(() => import('../components/modules/Doctors/DoctorForm'));

const PatientList = lazy(() => import('../components/modules/Patients/PatientList'));
const PatientForm = lazy(() => import('../components/modules/Patients/PatientForm'));

const AppointmentList = lazy(() => import('../components/modules/Appointments/AppointmentList'));
const AppointmentForm = lazy(() => import('../components/modules/Appointments/AppointmentForm'));

const AppRoutes = () => (
  <Suspense fallback={<Loader />}>
    <Routes>
      <Route path="/doctors" element={<DoctorList />} />
      <Route path="/doctors/new" element={<DoctorForm />} />
      <Route path="/doctors/edit/:id" element={<DoctorForm />} />

      <Route path="/patients" element={<PatientList />} />
      <Route path="/patients/new" element={<PatientForm />} />
      <Route path="/patients/edit/:id" element={<PatientForm />} />

      <Route path="/appointments" element={<AppointmentList />} />
      <Route path="/appointments/new" element={<AppointmentForm />} />
      <Route path="/appointments/edit/:id" element={<AppointmentForm />} />
    </Routes>
  </Suspense>
);

export default AppRoutes;
