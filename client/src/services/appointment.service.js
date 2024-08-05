import axios from 'axios';
import { API_BASE_URL } from '../config';

export class AppointmentService {
  static async postAppointment(appointmentData) {
    const response = await axios.post(`${API_BASE_URL}/api/appointments/`, {
      data: appointmentData,
    });
    return response.data;
  }
}
