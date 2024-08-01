import axios from 'axios';
import { API_BASE_URL } from '../config';

export class AuthService {
  static async login(loginData) {
    const response = await axios.post(`${API_BASE_URL}/api/auth/login`, {
      data: loginData,
    });
    return response.data;
  }
}
