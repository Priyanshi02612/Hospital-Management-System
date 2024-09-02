import axios from 'axios';
import { API_BASE_URL } from '../config';

export class UserService {
  static async getUserDetails(userId) {
    const response = await axios.get(`${API_BASE_URL}/api/users/${userId}`);
    return response.data;
  }

  static async updateUser(userId, accountData) {
    const response = await axios.put(
      `${API_BASE_URL}/api/users/patient/${userId}`,
      { data: accountData }
    );
    return response.data;
  }

  static async getAllDoctors() {
    const response = await axios.get(`${API_BASE_URL}/api/users/doctors`);
    return response.data;
  }

  static async getDoctorsByDepartment(department, gender) {
    const response = await axios.post(
      `${API_BASE_URL}/api/users/doctors?department=${department}&gender=${gender}`
    );
    return response.data;
  }

  static async getDoctorById(doctorId) {
    const response = await axios.get(`${API_BASE_URL}/api/users/${doctorId}`);
    return response.data;
  }

  static async updatePassword(userId, password) {
    const response = await axios.put(`${API_BASE_URL}/api/users/passwords`, {
      userId,
      password,
    });
    return response.data;
  }

  static async updateProfilePicture(userId, formData) {
    const response = await axios.put(
      `${API_BASE_URL}/api/users/user-photo/${userId}`,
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
