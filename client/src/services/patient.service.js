import apiClient from './api';

export class PatientService {
  static async getOverview() {
    const response = await apiClient.get('/api/patient/overview');
    return response.data;
  }

  static async getNotifications() {
    const response = await apiClient.get('/api/patient/notifications');
    return response.data;
  }

  static async markNotificationRead(id) {
    const response = await apiClient.put(`/api/patient/notifications/${id}/read`);
    return response.data;
  }

  static async markAllNotificationsRead() {
    const response = await apiClient.put('/api/patient/notifications/read-all');
    return response.data;
  }

  static async getMedicalRecords() {
    const response = await apiClient.get('/api/patient/medical-records');
    return response.data;
  }
}
