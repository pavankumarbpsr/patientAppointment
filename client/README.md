

# Patient Appointment Booking System - Client

## Overview
This is the **frontend** for the Patient Appointment Booking System using **React (Functional Components)**.  
It implements **lazy loading** and communicates with the server using **REST APIs**.

---

## Features
- CRUD operations for **Doctors**, **Patients**, and **Appointments**
- Appointment scheduling with start/end time validation
- Form validation:
  - Phone numbers (10–15 digits)
  - Email format
  - Appointment `endTime >= startTime`
- Pre-fill existing data on edit
- Lazy loading using `React.lazy()` + `Suspense`

---

## Project Structure

client/
├─ api/ # API calls
├─ modules/
│ ├─ Doctors/
│ │ ├─ DoctorForm.js
│ │ └─ DoctorList.js
│ ├─ Patients/
│ │ ├─ PatientForm.js
│ │ └─ PatientList.js
│ └─ Appointments/
│ ├─ AppointmentForm.js
│ └─ AppointmentList.js
├─ App.js # App routes with lazy loading
└─ index.js # Entry point


1. Install dependencies:

```bash
cd client
npm install


## start the client server

npm start  (will run on(port number varies): http://localhost:3000)


