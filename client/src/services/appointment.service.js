import axios from 'axios';
import { API_BASE_URL } from '../config';

export class AppointmentService {
  static async postAppointment(appointmentData, userId) {
    const response = await axios.post(`${API_BASE_URL}/api/appointments/`, {
      data: appointmentData,
      userId,
    });
    return response.data;
  }

  static async updatePatient(appointmentData, appointmentId) {
    const response = await axios.put(
      `${API_BASE_URL}/api/appointments/patient/${appointmentId}`,
      { appointmentData }
    );
    return response.data;
  }

  static async getAppointments(patientId) {
    const response = await axios.get(
      `${API_BASE_URL}/api/appointments/patient/${patientId}`
    );
    return response.data;
  }
}
