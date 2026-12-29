import apiClient from './api';

export class ContentService {
  static async getSettings() {
    const response = await apiClient.get('/api/content/settings');
    return response.data;
  }

  static async getDepartments() {
    const response = await apiClient.get('/api/content/departments');
    return response.data;
  }

  static async getDepartmentBySlug(slug) {
    const response = await apiClient.get(`/api/content/departments/${encodeURIComponent(slug)}`);
    return response.data;
  }

  static async getServices(params = {}) {
    const response = await apiClient.get('/api/content/services', { params });
    return response.data;
  }

  static async getServiceBySlug(slug) {
    const response = await apiClient.get(`/api/content/services/${encodeURIComponent(slug)}`);
    return response.data;
  }

  static async getTestimonials() {
    const response = await apiClient.get('/api/content/testimonials');
    return response.data;
  }

  static async getArticles(params = {}) {
    const response = await apiClient.get('/api/content/articles', { params });
    return response.data;
  }

  static async getArticleBySlug(slug) {
    const response = await apiClient.get(`/api/content/articles/${encodeURIComponent(slug)}`);
    return response.data;
  }

  static async getFaqs(params = {}) {
    const response = await apiClient.get('/api/content/faqs', { params });
    return response.data;
  }

  static async getInsurancePartners() {
    const response = await apiClient.get('/api/content/insurance-partners');
    return response.data;
  }

  static async subscribeNewsletter(email, consentGiven = true) {
    const response = await apiClient.post('/api/content/newsletter/subscribe', {
      email,
      consentGiven,
    });
    return response.data;
  }

  static async unsubscribeNewsletter(payload) {
    const response = await apiClient.post('/api/content/newsletter/unsubscribe', payload);
    return response.data;
  }
}
