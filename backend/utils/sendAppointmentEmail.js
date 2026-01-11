const nodemailer = require("nodemailer");
require("dotenv").config(); // Load environment variables

const sendEmail = async (to, appointment) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // Set in .env
        pass: process.env.EMAIL_PASS, // Set in .env
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: to,
      subject: "Appointment Confirmation",
      html: `
        <h2>Appointment Booking</h2>
        <p>Dear <strong>${appointment.name}</strong>,</p>
        <p>Your appointment has been successfully booked.</p>
        <h3>Appointment Details:</h3>
        <ul>
          <li><strong>Date:</strong> ${appointment.date}</li>
          <li><strong>Time:</strong> ${appointment.time}</li>
          <li><strong>Issue:</strong> ${appointment.issueDescription}</li>
          <li><strong>Address:</strong> ${appointment.address}, Building No: ${appointment.buildingNo}, House No: ${appointment.houseNo}</li>
          <li><strong>Payment Mode:</strong> ${appointment.paymentMode}</li>
        </ul>
        <p>Thank you for choosing our service!</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    //console.log(`📧 Email sent to ${to}`);
  } catch (error) {
    console.error("❌ Error sending email:", error.message);
  }
};

module.exports = sendEmail;
