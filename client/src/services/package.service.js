import apiClient from './api';

export class PackageService {
  static async getPackages() {
    const response = await apiClient.get('/api/packages');
    return response.data;
  }

  static async getPackageBySlug(slug) {
    const response = await apiClient.get(`/api/packages/${encodeURIComponent(slug)}`);
    return response.data;
  }

  static async bookPackage(payload) {
    const response = await apiClient.post('/api/packages/bookings', payload);
    return response.data;
  }

  static async getMyBookings() {
    const response = await apiClient.get('/api/packages/bookings/my');
    return response.data;
  }

  static async cancelBooking(id, reason = '') {
    const response = await apiClient.post(`/api/packages/bookings/${id}/cancel`, { reason });
    return response.data;
  }
}
