const nodemailer = require("nodemailer");
require("dotenv").config(); // Load environment variables

const sendAppointmentNotification = async ({ email, name, date, time, status, providerName, address }) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // Set in .env
        pass: process.env.EMAIL_PASS, // Set in .env
      },
    });

    let subject = "";
    let html = "";

    if (status === "Confirmed") {
      subject = "Appointment Confirmed - SocioFix";
      html = `
        <h3>Hello ${name},</h3>
        <p>Your appointment has been <strong>confirmed</strong> by the service provider <strong>${providerName}</strong>.</p>
        <p><strong>Date:</strong> ${date}<br/><strong>Time:</strong> ${time}</p>
        <p><strong>Address:</strong> ${address}</p>
        <p>Thank you for using SocioFix!</p>
      `;
    } else if (status === "Cancelled") {
      subject = "Appointment Cancelled - SocioFix";
      html = `
        <h3>Hello ${name},</h3>
        <p>Your appointment with <strong>${providerName}</strong> scheduled for <strong>${date}</strong> at <strong>${time}</strong> has been <strong>cancelled</strong>.</p>
        <p>We apologize for the inconvenience.</p>
        <p>You may book a new appointment at your convenience.</p>
        <p>Thank you for using SocioFix!</p>
      `;
    } else {
      // Invalid or unhandled status
      console.error("Invalid status provided to email utility.");
      return;
    }

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject,
      html,
    };

    await transporter.sendMail(mailOptions);
  } catch (err) {
    console.error("Error sending appointment email:", err);
  }
};

module.exports = sendAppointmentNotification;
