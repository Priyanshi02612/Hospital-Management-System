import axios from 'axios';
import { API_BASE_URL } from '../config';

export class MessageService {
  static async getMessages() {
    const response = await axios.get(`${API_BASE_URL}/api/messages/`);
    return response.data;
  }

  static async sendMessage(messageData) {
    const response = await axios.post(
      `${API_BASE_URL}/api/messages/send-message`,
      {
        data: messageData,
      }
    );
    return response.data;
  }
}
