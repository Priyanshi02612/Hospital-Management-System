import axios from 'axios';
import { API_BASE_URL } from '../config';

export class UserService {
  static async getAllAppointments(token) {
    const response = await axios.post(`${API_BASE_URL}/api/appointments/all`, {
      token,
    });
    return response.data;
  }

  static async updateStatus(token, status, appointmentId) {
    const response = await axios.put(
      `${API_BASE_URL}/api/appointments/${appointmentId}`,
      {
        token,
        status,
      }
    );
    return response.data;
  }

  static async getUserDetails(userId, token) {
    const response = await axios.post(
      `${API_BASE_URL}/api/users/admin/${userId}`,
      { token }
    );
    return response.data;
  }

  static async getAllMessages(token) {
    const response = await axios.post(`${API_BASE_URL}/api/messages/`, {
      token,
    });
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
}
