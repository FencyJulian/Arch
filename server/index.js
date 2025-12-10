const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Nodemailer Transporter
const transporter = nodemailer.createTransport({
  service: 'gmail', // You can change this to another service or use host/port
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS // App Password, not your regular password
  }
});

// Verify Transporter
transporter.verify((error, success) => {
  if (error) {
    console.log('Error connecting to email service:', error);
  } else {
    console.log('Server is ready to take messages');
  }
});

// Contact Route
app.post('/api/contact', async (req, res) => {
  const { user_name, user_email, user_phone, project_type, message } = req.body;

  const mailOptions = {
    from: `"${user_name}" <${user_email}>`, // Sender address
    to: process.env.EMAIL_USER, // List of receivers (your email)
    subject: `New Project Inquiry: ${project_type}`, // Subject line
    html: `
      <h3>New Project Inquiry</h3>
      <p><strong>Name:</strong> ${user_name}</p>
      <p><strong>Email:</strong> ${user_email}</p>
      <p><strong>Phone:</strong> ${user_phone}</p>
      <p><strong>Project Type:</strong> ${project_type}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ status: 'success', message: 'Email sent successfully!' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ status: 'error', message: 'Failed to send email.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
