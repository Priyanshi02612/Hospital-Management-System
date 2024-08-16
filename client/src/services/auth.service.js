import axios from 'axios';
import { API_BASE_URL } from '../config';

export class AuthService {
  static async patientRegister(registerData) {
    const response = await axios.post(`${API_BASE_URL}/api/auth/register`, {
      data: registerData,
    });
    return response.data;
  }

  static async login(loginData) {
    const response = await axios.post(`${API_BASE_URL}/api/auth/login`, {
      data: loginData,
    });
    return response.data;
  }

  static async googleLogin(loginData) {
    const response = await axios.post(`${API_BASE_URL}/api/auth/google-login`, {
      data: loginData,
    });
    return response.data;
  }

  static async forgotPassword(userId, password) {
    const response = await axios.post(
      `${API_BASE_URL}/api/auth/forgot-password`,
      {
        userId,
        password,
      }
    );
    return response.data;
  }
}
