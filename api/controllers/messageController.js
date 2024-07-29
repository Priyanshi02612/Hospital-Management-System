const MessageModel = require('../models/message.model');
const validator = require('validator');

class messageController {
  sendMessage = async (req, res) => {
    try {
      const messageData = req.body.data;

      if (
        (!messageData.firstname,
        !messageData.lastname,
        !messageData.email,
        !messageData.phone,
        !messageData.message)
      ) {
        return res.status(400).json({
          success: false,
          message: 'All fields are required',
        });
      }

      // Validate email format
      if (!validator.isEmail(messageData.email)) {
        return res.status(400).json({
          success: false,
          message: 'Please provide a valid email.',
        });
      }

      const newMessage = await MessageModel.create(messageData);

      return res.status(200).json({
        success: true,
        message: 'Message sent successfully',
        newMessage,
      });
    } catch (error) {
      console.log(error);
      return res.status(501).json({
        success: false,
        message: 'Error while sending message!',
        newMessage,
      });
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
      return res.status(501).json({
        success: false,
        message: 'Error while fetching messages!',
        newMessage,
      });
    }
  };
}

module.exports = new messageController();
