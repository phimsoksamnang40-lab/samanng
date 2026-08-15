const User = require('../models/User');
const Cart = require('../models/Cart');
const authService = require('../services/authService');
const emailService = require('../services/emailService');
const jwt = require('jsonwebtoken');

const authController = {
  register: async (req, res, next) => {
    try {
      const { name, email, password, phone } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({ error: 'Name, email, and password are required.' });
      }

      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        return res.status(400).json({ error: 'User with this email already exists.' });
      }

      const hashedPassword = await authService.hashPassword(password);
      const user = await User.create({
        name,
        email,
        password: hashedPassword,
        phone,
        role: 'customer',
      });

      // Create a cart for the new user
      await Cart.create({ userId: user.id });

      // Send welcome email (asynchronous)
      emailService.sendWelcomeEmail(user.email, user.name);

      const token = authService.generateToken(user);
      return res.status(201).json({
        message: 'Registration successful.',
        token,
        user: { id: user.id, name: user.name, email: user.email, role: user.role }
      });
    } catch (error) {
      next(error);
    }
  },

  login: async (req, res, next) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required.' });
      }

      const user = await User.findOne({ where: { email } });
      if (!user || !user.isActive) {
        return res.status(401).json({ error: 'Invalid email or password.' });
      }

      const isMatch = await authService.comparePassword(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ error: 'Invalid email or password.' });
      }

      const token = authService.generateToken(user);
      return res.status(200).json({
        message: 'Login successful.',
        token,
        user: { id: user.id, name: user.name, email: user.email, role: user.role }
      });
    } catch (error) {
      next(error);
    }
  },

  logout: async (req, res, next) => {
    try {
      // In a stateless JWT setup, client discards the token. Can be paired with redis blacklist if needed.
      return res.status(200).json({ message: 'Logged out successfully.' });
    } catch (error) {
      next(error);
    }
  },

  refresh: async (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Refresh token required.' });
      }

      const token = authHeader.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'super_secure_jwt_secret_key_2026', { ignoreExpiration: true });
      
      const user = await User.findByPk(decoded.id);
      if (!user || !user.isActive) {
        return res.status(401).json({ error: 'Invalid user token.' });
      }

      const newToken = authService.generateToken(user);
      return res.status(200).json({
        token: newToken,
        user: { id: user.id, name: user.name, email: user.email, role: user.role }
      });
    } catch (error) {
      return res.status(401).json({ error: 'Unable to refresh token.' });
    }
  },

  forgotPassword: async (req, res, next) => {
    try {
      const { email } = req.body;
      if (!email) {
        return res.status(400).json({ error: 'Email is required.' });
      }

      const user = await User.findOne({ where: { email } });
      if (!user) {
        return res.status(404).json({ error: 'No user registered with this email.' });
      }

      const resetToken = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
      emailService.sendPasswordReset(user.email, resetToken);

      return res.status(200).json({ message: 'Password reset link sent to your email.' });
    } catch (error) {
      next(error);
    }
  },

  resetPassword: async (req, res, next) => {
    try {
      const { email, token, newPassword } = req.body;
      if (!email || !newPassword) {
        return res.status(400).json({ error: 'Email and new password are required.' });
      }

      const user = await User.findOne({ where: { email } });
      if (!user) {
        return res.status(404).json({ error: 'User not found.' });
      }

      const hashedPassword = await authService.hashPassword(newPassword);
      user.password = hashedPassword;
      await user.save();

      return res.status(200).json({ message: 'Password reset successful. You can now login.' });
    } catch (error) {
      next(error);
    }
  },

  getMe: async (req, res, next) => {
    try {
      const user = await User.findByPk(req.user.id, {
        attributes: { exclude: ['password'] }
      });
      return res.status(200).json(user);
    } catch (error) {
      next(error);
    }
  },
};

module.exports = authController;
