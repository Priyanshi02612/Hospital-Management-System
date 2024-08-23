import axios from 'axios';
import { API_BASE_URL } from '../config';

export class PaymentService {
  static async sendPayment(fees, appointmentId) {
    const response = await axios.post(
      `${API_BASE_URL}/api/payments/create-checkout-session`,
      { fees, appointmentId },
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
    return response.data;
  }

  static async updatePaymentStatus(appointmentId, isPaid) {
    const response = await axios.put(
      `${API_BASE_URL}/api/payments/${appointmentId}`,
      { isPaid }
    );
    return response.data;
  }

  static async sendMail(mailData) {
    const response = await axios.post(
      `${API_BASE_URL}/api/payments/send-mail`,
      mailData
    );
    return response.data;
  }
}
