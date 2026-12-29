import apiClient from './api';

export class MessageService {
  static async getMessages() {
    const response = await apiClient.get('/api/messages/');
    return response.data;
  }

  static async sendMessage(messageData) {
    const response = await apiClient.post('/api/messages/', {
      data: messageData,
    });
    return response.data;
  }
}
