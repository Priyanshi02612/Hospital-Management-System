import apiClient from './api';

export class AppointmentService {
  static async postAppointment(appointmentData, userId) {
    const response = await apiClient.post('/api/appointments/', {
      data: appointmentData,
      userId,
    });
    return response.data;
  }

  static async updatePatient(appointmentData, appointmentId) {
    const response = await apiClient.put(
      `/api/appointments/patient/${appointmentId}`,
      appointmentData
    );
    return response.data;
  }

  static async getAppointments(patientId, params = {}) {
    const response = await apiClient.get(`/api/appointments/patient/${patientId}`, {
      params,
    });
    return response.data;
  }

  static async getAppointmentById(appointmentId) {
    const response = await apiClient.get(`/api/appointments/detail/${appointmentId}`);
    return response.data;
  }

  static async cancelAppointment(appointmentId, reason = '') {
    const response = await apiClient.post(`/api/appointments/${appointmentId}/cancel`, {
      reason,
    });
    return response.data;
  }

  static async rescheduleAppointment(appointmentId, { appointmentDate, appointmentTime, reason }) {
    const response = await apiClient.post(`/api/appointments/${appointmentId}/reschedule`, {
      appointmentDate,
      appointmentTime,
      reason,
    });
    return response.data;
  }
}
