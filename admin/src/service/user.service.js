import axios from 'axios';
import { API_BASE_URL } from '../config';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export class UserService {
  static async getAllAppointments() {
    const response = await api.get('/api/appointments/');
    return response.data;
  }

  static async updateStatus(status, appointmentId) {
    const response = await api.put(`/api/appointments/${appointmentId}`, {
      status,
    });
    return response.data;
  }

  static async getUserDetails(userId) {
    const response = await api.get(`/api/users/${userId}`);
    return response.data;
  }

  static async getAllMessages() {
    const response = await api.get('/api/messages/');
    return response.data;
  }

  static async getAllDoctors() {
    const response = await api.get('/api/users/doctors/');
    return response.data;
  }

  static async addNewDoctor(formData) {
    const response = await api.post('/api/users/doctor/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }

  static async addNewAdmin(adminData) {
    const response = await api.post('/api/users/admin/', {
      data: adminData,
    });
    return response.data;
  }

  static async deleteAppointment(appointmentId) {
    const response = await api.delete(`/api/appointments/${appointmentId}`);
    return response.data;
  }
}
