# Patient Appointment Booking System - Server

## Overview
This is the **backend** for the Patient Appointment Booking System using **Node.js, Express, and MongoDB**.  
It follows **three-tier architecture** (Controller → Service → Repository) and **API standards**.

---

## Features
- CRUD operations for **Doctors**, **Patients**, and **Appointments**
- Appointment scheduling
- Applying Validation
- Consistent API response format
- Supports dependency injection (DI)

---

## Project Structure

server/
├─ controllers/ # Handles API requests/responses
├─ services/ # Business logic
├─ queries/ # MongoDB queries
├─ models/ # Mongoose schemas
├─ routes/ # API routes
├─ app.js # Express app setup
└─ server.js # Server entry point


## API Endpoints

### Doctor
| Method | Endpoint             | Description        |
|--------|--------------------|------------------|
| GET    | /api/doctors        | List all doctors  |
| GET    | /api/doctors/:id    | Get doctor by ID  |
| POST   | /api/doctors        | Create a doctor   |
| PATCH  | /api/doctors/:id    | Update doctor     |
| DELETE | /api/doctors/:id    | Delete doctor     |

### Patient
| Method | Endpoint             | Description        |
|--------|--------------------|------------------|
| GET    | /api/patients       | List all patients |
| GET    | /api/patients/:id   | Get patient by ID |
| POST   | /api/patients       | Create a patient  |
| PATCH  | /api/patients/:id   | Update patient    |
| DELETE | /api/patients/:id   | Delete patient    |

### Appointment
| Method | Endpoint                | Description         |
|--------|------------------------|-------------------|
| GET    | /api/appointments       | List all appointments |
| GET    | /api/appointments/:id   | Get appointment by ID |
| POST   | /api/appointments       | Create appointment   |
| PATCH  | /api/appointments/:id   | Update appointment   |
| DELETE | /api/appointments/:id   | Delete appointment   |


## Installation


```bash
cd server
npm install

## Create .env file with port and database url

# sample
PORT=4000
MONGO_URI=your_mongodb_connection_string


## start the Server

npm run dev

