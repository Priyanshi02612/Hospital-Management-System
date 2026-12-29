const MessageModel = require('../models/message.model');
const { assertEmail, assertRequiredFields } = require('../validators');

class MessageController {
  sendMessage = async (req, res, next) => {
    try {
      const messageData = req.body.data || req.body;

      assertRequiredFields(messageData, [
        'firstname',
        'lastname',
        'email',
        'phone',
        'message',
      ]);
      assertEmail(messageData.email);

      const newMessage = await MessageModel.create({
        firstname: messageData.firstname,
        lastname: messageData.lastname,
        email: String(messageData.email).toLowerCase().trim(),
        phone: String(messageData.phone),
        subject: messageData.subject || 'General Inquiry',
        message: messageData.message,
      });

      return res.status(201).json({
        success: true,
        message: 'Message sent successfully. Our team will get back to you shortly.',
        newMessage,
        data: newMessage,
      });
    } catch (error) {
      return next(error);
    }
  };

  getAllMessages = async (req, res, next) => {
    try {
      const messages = await MessageModel.find().sort({ createdAt: -1 });
      return res.status(200).json({
        success: true,
        messages,
        data: messages,
      });
    } catch (error) {
      return next(error);
    }
  };
}

module.exports = new MessageController();
