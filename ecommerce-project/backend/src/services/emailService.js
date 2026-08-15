const nodemailer = require('nodemailer');

// Configure mock or real mail transport using SMTP credentials
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.mailtrap.io',
  port: process.env.SMTP_PORT || 2525,
  auth: {
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
  },
});

const emailService = {
  sendWelcomeEmail: async (email, name) => {
    const mailOptions = {
      from: process.env.EMAIL_FROM || 'noreply@ecommerce.com',
      to: email,
      subject: 'Welcome to Our Premium Shop!',
      html: `<h1>Welcome ${name}!</h1><p>Thank you for creating an account with us. Enjoy our premium curation.</p>`,
    };

    try {
      if (process.env.SMTP_USER) {
        await transporter.sendMail(mailOptions);
      } else {
        console.log(`[EMAIL DEV MOCK] Welcome email sent to: ${email}`);
      }
    } catch (error) {
      console.error('Error sending welcome email:', error);
    }
  },

  sendOrderConfirmation: async (email, orderId, totalAmount) => {
    const mailOptions = {
      from: process.env.EMAIL_FROM || 'noreply@ecommerce.com',
      to: email,
      subject: `Order Confirmation - #${orderId}`,
      html: `<h1>Order Received!</h1><p>Thank you for your purchase. Your order <strong>#${orderId}</strong> totaling $${totalAmount} is being processed.</p>`,
    };

    try {
      if (process.env.SMTP_USER) {
        await transporter.sendMail(mailOptions);
      } else {
        console.log(`[EMAIL DEV MOCK] Order confirmation sent to: ${email} for order #${orderId}`);
      }
    } catch (error) {
      console.error('Error sending order confirmation email:', error);
    }
  },

  sendPasswordReset: async (email, resetToken) => {
    const resetUrl = `${process.env.CLIENT_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}`;
    const mailOptions = {
      from: process.env.EMAIL_FROM || 'noreply@ecommerce.com',
      to: email,
      subject: 'Password Reset Request',
      html: `<h1>Reset Password</h1><p>You requested a password reset. Click the link below to set a new password:</p><p><a href="${resetUrl}">${resetUrl}</a></p>`,
    };

    try {
      if (process.env.SMTP_USER) {
        await transporter.sendMail(mailOptions);
      } else {
        console.log(`[EMAIL DEV MOCK] Password reset link sent to: ${email}`);
      }
    } catch (error) {
      console.error('Error sending password reset email:', error);
    }
  },
};

module.exports = emailService;
