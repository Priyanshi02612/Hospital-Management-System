const MessageModel = require('../models/message.model');
const validator = require('validator');

class messageController {
  sendMessage = async (req, res) => {
    try {
      console.log(req);
      const { firstname, lastname, email, phone, message } = req.body;

      if ((!firstname, !lastname, !email, !phone, !message)) {
        return res.status(400).json({
          success: false,
          message: 'All fields are required',
        });
      }

      // Validate email format
      if (!validator.isEmail(email)) {
        return res.status(400).json({
          success: false,
          message: 'Please provide a valid email.',
        });
      }

      const newMessage = await MessageModel.create({
        firstname,
        lastname,
        email,
        phone,
        message,
      });

      return res.status(200).json({
        success: true,
        message: 'Message sent successfully',
        newMessage,
      });
    } catch (error) {
      console.log(error);
    }
  };

  getAllMessages = async (req, res) => {
    try {
      const messages = await MessageModel.find();
      return res.status(200).json({
        success: true,
        messages,
      });
    } catch (error) {
      console.log(error);
    }
  };
}

module.exports = new messageController();
