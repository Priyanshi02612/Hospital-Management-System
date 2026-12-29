import apiClient from './api';

export class UserService {
  static async getUserDetails(userId) {
    const response = await apiClient.get(`/api/users/${userId}`);
    return response.data;
  }

  static async updateUser(userId, accountData) {
    const response = await apiClient.put(`/api/users/patient/${userId}`, {
      data: accountData,
    });
    return response.data;
  }

  static async getAllDoctors(params = {}) {
    const response = await apiClient.get('/api/users/doctors', { params });
    return response.data;
  }

  static async getDoctorById(doctorId) {
    const response = await apiClient.get(`/api/users/doctors/${doctorId}`);
    return response.data;
  }

  static async getDoctorAvailability(doctorId, date, excludeAppointmentId = null) {
    const params = { date };
    if (excludeAppointmentId) params.excludeAppointmentId = excludeAppointmentId;
    const response = await apiClient.get(`/api/users/doctors/${doctorId}/availability`, {
      params,
    });
    return response.data;
  }

  static async updatePassword(userId, password) {
    const response = await apiClient.put('/api/users/passwords', {
      userId,
      password,
    });
    return response.data;
  }

  static async updateProfilePicture(userId, formData) {
    const response = await apiClient.put(`/api/users/user-photo/${userId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }
}
