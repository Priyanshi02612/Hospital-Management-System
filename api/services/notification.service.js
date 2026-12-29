const NotificationModel = require('../models/notification.model');

class NotificationService {
  async createNotification({ userId, title, message, type = 'system', link = '', metadata = {} }) {
    if (!userId) return null;
    try {
      return await NotificationModel.create({
        userId,
        title,
        message,
        type,
        link,
        metadata,
      });
    } catch (err) {
      console.error('Notification creation error:', err.message);
      return null;
    }
  }
}

module.exports = new NotificationService();
