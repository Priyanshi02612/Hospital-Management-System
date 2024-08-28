import axios from 'axios';
import { API_BASE_URL } from '../config';

export class UserService {
  static async getAllAppointments() {
    const response = await axios.get(`${API_BASE_URL}/api/appointments/`);
    return response.data;
  }

  static async updateStatus(status, appointmentId) {
    const response = await axios.put(
      `${API_BASE_URL}/api/appointments/${appointmentId}`,
      {
        status,
      }
    );
    return response.data;
  }

  static async getUserDetails(userId) {
    const response = await axios.get(`${API_BASE_URL}/api/users/${userId}`);
    return response.data;
  }

  static async getAllMessages() {
    const response = await axios.get(`${API_BASE_URL}/api/messages/`);
    return response.data;
  }

  static async getAllDoctors() {
    const response = await axios.get(`${API_BASE_URL}/api/users/doctors/`);
    return response.data;
  }

  static async addNewDoctor(formData) {
    const response = await axios.post(
      `${API_BASE_URL}/api/users/doctor/`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data;
  }

  static async addNewAdmin(adminData) {
    const response = await axios.post(`${API_BASE_URL}/api/users/admin/`, {
      data: adminData,
    });
    return response.data;
  }

  static async deleteAppointment(appointmentId) {
    const response = await axios.delete(
      `${API_BASE_URL}/api/appointments/${appointmentId}`
    );
    return response.data;
  }
}
