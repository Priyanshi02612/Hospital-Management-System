import apiClient from './api';

export class PaymentService {
  static async sendPayment(fees, appointmentId) {
    const response = await apiClient.post('/api/payments/create-checkout-session', {
      fees,
      appointmentId,
    });
    return response.data;
  }

  static async updatePaymentStatus(appointmentId, isPaid) {
    const response = await apiClient.put(`/api/payments/${appointmentId}`, {
      isPaid,
    });
    return response.data;
  }

  static async sendMail(mailData) {
    const response = await apiClient.post('/api/payments/send-mail', mailData);
    return response.data;
  }
}
