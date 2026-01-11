require("dotenv").config();
const nodemailer = require("nodemailer");

const sendOTPEmail = async (email, subject, message) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,  // Fetch from .env
      pass: process.env.EMAIL_PASS   // Fetch from .env
    }
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: subject,
    text: message
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendOTPEmail;
