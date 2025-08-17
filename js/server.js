// server.js - Node.js backend for email sending
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // limit each IP to 5 requests per windowMs
    message: 'Too many requests from this IP, please try again later.'
});

app.use('/api/send-email', limiter);

// Email configuration
const transporter = nodemailer.createTransporter({
    service: 'gmail', // or your email service
    auth: {
        user: 'your-email@gmail.com',
        pass: 'your-app-password' // Use app password for Gmail
    }
});

// Send email endpoint
app.post('/api/send-email', async (req, res) => {
    try {
        const { name, email, phone, service, message } = req.body;

        // Validate required fields
        if (!name || !email || !service || !message) {
            return res.status(400).json({ error: 'Required fields missing' });
        }

        // Email to business
        const businessEmailOptions = {
            from: 'your-email@gmail.com',
            to: 'info@naikdecorators.com',
            subject: `New Event Inquiry - ${service} from ${name}`,
            html: `
                <h2>New Event Inquiry</h2>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
                <p><strong>Service:</strong> ${service}</p>
                <p><strong>Message:</strong></p>
                <p>${message}</p>
            `
        };

        // Confirmation email to customer
        const customerEmailOptions = {
            from: 'info@naikdecorators.com',
            to: email,
            subject: 'Thank you for your inquiry - Naik Decorators',
            html: `
                <h2>Thank you for contacting Naik Decorators!</h2>
                <p>Dear ${name},</p>
                <p>We have received your inquiry about <strong>${service}</strong> and will get back to you within 24 hours.</p>
                <p>Our team is excited to help make your event unforgettable!</p>
                <p>Best regards,<br>Naik Decorators & Events Management Team</p>
            `
        };

        // Send emails
        await transporter.sendMail(businessEmailOptions);
        await transporter.sendMail(customerEmailOptions);

        res.json({ success: true, message: 'Emails sent successfully' });

    } catch (error) {
        console.error('Email error:', error);
        res.status(500).json({ error: 'Failed to send email' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// package.json dependencies:
/*
{
  "dependencies": {
    "express": "^4.18.2",
    "nodemailer": "^6.9.1",
    "cors": "^2.8.5",
    "express-rate-limit": "^6.7.0"
  }
}
*/