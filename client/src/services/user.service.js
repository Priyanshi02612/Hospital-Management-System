import axios from 'axios';
import { API_BASE_URL } from '../config';

export class UserService {
  static async getUserDetails(userId, token) {
    const response = await axios.post(
      `${API_BASE_URL}/api/users/patient/${userId}`,
      { token }
    );
    return response.data;
  }

  static async updateUser(userId, token, accountData) {
    const response = await axios.put(
      `${API_BASE_URL}/api/users/patient/${userId}`,
      { token, accountData }
    );
    return response.data;
  }

  static async getAllDoctors() {
    const response = await axios.get(`${API_BASE_URL}/api/users/doctors`);
    return response.data;
  }
}
