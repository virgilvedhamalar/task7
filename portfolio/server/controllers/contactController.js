import Contact from '../models/Contact.js';
import { isConnected, getLocalMessages, addLocalMessage } from '../config/db.js';

/**
 * @desc    Get all contact messages
 * @route   GET /api/contact
 * @access  Public
 */
export const getMessages = async (req, res, next) => {
  try {
    if (isConnected()) {
      const messages = await Contact.find().sort({ createdAt: -1 });
      return res.status(200).json({
        success: true,
        count: messages.length,
        data: messages
      });
    } else {
      const messages = await getLocalMessages();
      return res.status(200).json({
        success: true,
        count: messages.length,
        data: messages,
        database: 'Local Fallback Storage (Mongoose connection inactive)'
      });
    }
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Submit a new contact message
 * @route   POST /api/contact
 * @access  Public
 */
export const createMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    // Server-side validation
    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, error: 'Name is required' });
    }

    if (!email || !email.trim()) {
      return res.status(400).json({ success: false, error: 'Email is required' });
    }

    // Email regex validation
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, error: 'Please provide a valid email address' });
    }

    if (!subject || !subject.trim()) {
      return res.status(400).json({ success: false, error: 'Subject is required' });
    }

    if (!message || message.trim().length < 20) {
      return res.status(400).json({ success: false, error: 'Message is required and must be at least 20 characters long' });
    }

    const messageData = {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim()
    };

    if (isConnected()) {
      const contact = await Contact.create(messageData);
      return res.status(201).json({
        success: true,
        message: 'Message stored successfully in MongoDB',
        data: contact
      });
    } else {
      const contact = await addLocalMessage(messageData);
      return res.status(201).json({
        success: true,
        message: 'Message stored successfully in Local Fallback Storage',
        data: contact
      });
    }
  } catch (error) {
    next(error);
  }
};
