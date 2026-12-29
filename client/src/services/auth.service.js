import apiClient from './api';

export class AuthService {
  static async patientRegister(registerData) {
    const response = await apiClient.post('/api/auth/register', {
      data: registerData,
    });
    return response.data;
  }

  static async login(loginData) {
    const response = await apiClient.post('/api/auth/login', {
      data: loginData,
    });
    return response.data;
  }

  static async googleLogin(loginData) {
    const response = await apiClient.post('/api/auth/google-login', {
      data: loginData,
    });
    return response.data;
  }

  static async forgotPassword(email) {
    const response = await apiClient.post('/api/auth/forgot-password', { email });
    return response.data;
  }

  static async resetPassword(token, password) {
    const response = await apiClient.post('/api/auth/reset-password', {
      token,
      password,
    });
    return response.data;
  }

  static async getMe() {
    const response = await apiClient.get('/api/auth/me');
    return response.data;
  }
}
