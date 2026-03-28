import axios from 'axios';
import { mockAuthService, mockAppointmentService, mockDoctorService, mockPatientService } from './mockApi';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';
const USE_MOCK = true; // Set to false to use real API

const api = axios.create({
  baseURL: API_URL
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Check if backend is available (optional - not currently used)
// const backendAvailable = async () => {
//   try {
//     await axios.get('http://localhost:8000/api/health', { timeout: 2000 });
//     return true;
//   } catch {
//     return false;
//   }
// };

export const authService = USE_MOCK ? mockAuthService : {
  register: (name, email, password, role, phone) =>
    api.post('/auth/register', { name, email, password, role, phone }),
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  getProfile: () => api.get('/auth/profile')
};

export const appointmentService = USE_MOCK ? mockAppointmentService : {
  getAppointments: () => api.get('/appointments'),
  bookAppointment: (data) => api.post('/appointments', data),
  rescheduleAppointment: (id, data) => api.put(`/appointments/${id}`, data),
  cancelAppointment: (id) => api.delete(`/appointments/${id}`),
  getAppointmentById: (id) => api.get(`/appointments/${id}`)
};

export const doctorService = USE_MOCK ? mockDoctorService : {
  getAllDoctors: () => api.get('/doctors'),
  getDoctorById: (id) => api.get(`/doctors/${id}`),
  getDoctorsBySpecialization: (specialization) =>
    api.get(`/doctors/specialization/${specialization}`),
  updateProfile: (data) => api.put('/doctors/profile', data)
};

export const patientService = USE_MOCK ? mockPatientService : {
  getProfile: () => api.get('/patients/profile'),
  updateProfile: (data) => api.put('/patients/profile', data)
};

export default api;
