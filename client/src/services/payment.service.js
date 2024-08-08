import axios from 'axios';
import { API_BASE_URL } from '../config';

export class PaymentService {
  static async sendPayment(fees) {
    const response = await axios.post(
      `${API_BASE_URL}/api/payments/create-checkout-session`,
      { fees },
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
    return response.data;
  }
}
