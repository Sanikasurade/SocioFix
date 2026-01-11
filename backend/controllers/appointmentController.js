// const Appointment = require("../models/appointment");

// exports.bookAppointment = async (req, res) => {
//   try {
//     const { name, contact, address, buildingNo, houseNo, date, time, issueDescription, paymentMode, issueImage, service_provider_id } = req.body;
//     const user_id = req.user._id; // Assuming user is authenticated and available in req.user
    
//     if (!user_id) {
//       return res.status(400).json({ message: "User ID is required" });
//     }

//     if (!service_provider_id) {
//       return res.status(400).json({ message: "Service Provider ID are required" });
//     }

//     const newAppointment = new Appointment({
//       user_id,
//       service_provider_id,
//       name,
//       contact,
//       address,
//       buildingNo,
//       houseNo,
//       date,
//       time,
//       issueDescription,
//       paymentMode,
//       issueImage,
//     });

//     await newAppointment.save();
//     res.status(201).json({ message: "Appointment booked successfully", appointment: newAppointment });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };

//const multer = require("multer");

const appointment = require("../models/appointment");
const Appointment = require("../models/appointment");
const sendEmail = require("../utils/sendAppointmentEmail");
const notifyUserOnConfirm = require("../utils/notifyUserOnConfirm");

// // Configure multer storage
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "uploads/"); // Folder where files are stored
//   },
//   filename: function (req, file, cb) {
//     cb(null, Date.now() + "-" + file.originalname); // Generate a unique filename
//   }
// });

exports.bookAppointment = async (req, res) => {
  try {
    const { service_provider_name, name, contact, address, buildingNo, houseNo, date, time, issueDescription, paymentMode } = req.body;
    const service_provider_id = req.query.service_provider_id;
    const user_id = req.user._id;
    const user_email = req.user.email;

    if (!service_provider_id) {
      return res.status(400).json({ message: "Service Provider ID is required" });
    }

    let appointmentData = {
      user_id,
      user_email,
      service_provider_id,
      service_provider_name,
      name,
      contact,
      address,
      buildingNo,
      houseNo,
      date,
      time,
      issueDescription,
      paymentMode,
    };

    if (req.file) {
      appointmentData.issueImage = req.file.path;
    }

    const newAppointment = new Appointment(appointmentData);
    await newAppointment.save();

    // Booking email
    await sendEmail(user_email, newAppointment);

    res.status(200).json({ success: true, message: "Appointment booked successfully. Check your email for details", user_email });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getAppointment = async (req, res) => {
  try {
    const appointments = await Appointment.find();
    const updatedAppointments = appointments.map(appointment => ({
      ...appointment.toObject(),
      issueImage: appointment.issueImage?.replace(/^uploads[\/\\]/, "") || "",
    }));
    res.status(200).json(updatedAppointments);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch appointments", error: error.message });
  }
};

exports.getAppointmentsByServiceProvider = async (req, res) => {
  try {
    const serviceProviderId = req.query.serviceProviderId;

    if (!serviceProviderId) {
      return res.status(400).json({ message: "Service Provider ID is required" });
    }

    const appointments = await Appointment.find({ service_provider_id: serviceProviderId });

    const updatedAppointments = appointments.map((appointment) => ({
      ...appointment.toObject(),
      issueImage: appointment.issueImage?.replace(/^uploads[\/\\]/, "") || "",
    }));

    res.status(200).json(updatedAppointments);
  } catch (error) {
    console.error("Error fetching appointments for provider:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// // ✅ Updated: Use notifyUserOnConfirm for confirmation emails
// exports.confirmAppointment = async (req, res) => {
//   try {
//     const { appointmentId } = req.params;

//     const appointment = await Appointment.findById(appointmentId);
//     if (!appointment) {
//       return res.status(404).json({ message: "Appointment not found" });
//     }

//     appointment.confirmed = true;
//     await appointment.save();

//     // ⬇️ Send confirmation email using new utility
//     await notifyUserOnConfirm(
//       appointment.user_email,
//       appointment.name,
//       appointment.date,
//       appointment.time
//     );

//     res.status(200).json({ success: true, message: "Appointment confirmed and email sent." });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };

// exports.confirmAppointment = async (req, res) => {
//   try {
//     const { appointmentId } = req.params;

//     const appointment = await Appointment.findById(appointmentId);
//     if (!appointment) {
//       return res.status(404).json({ message: "Appointment not found" });
//     }

//     // ✅ Update status
//     appointment.status = "Confirmed";
//     await appointment.save();

//     const message = `
//       Dear ${appointment.name},<br><br>
//       Your appointment has been <strong>confirmed</strong> by the service provider <strong>${appointment.service_provider_name}</strong>.<br>
//       They will visit your location at <strong>${appointment.address}</strong> on <strong>${appointment.date}</strong> at <strong>${appointment.time}</strong>.<br><br>
//       Thank you for using SocioFix!<br>
//       <em>- SocioFix Team</em>
//     `;

//     await sendEmail(appointment.user_email, {
//       subject: "Appointment Confirmation - SocioFix",
//       html: message,
//     });

//     res.status(200).json({ success: true, message: "Appointment confirmed and email sent." });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };



// exports.confirmAppointment = async (req, res) => {
//   try {
//     const { appointmentId } = req.params;
//     const { status } = req.body;

//     const appointment = await Appointment.findById(appointmentId);
//     if (!appointment) {
//       return res.status(404).json({ message: "Appointment not found" });
//     }

//     // ✅ Allow only Confirmed or Cancelled status
//     if (!["Confirmed", "Cancelled"].includes(status)) {
//       return res.status(400).json({ message: "Invalid status value" });
//     }

//     // ✅ Update status
//     appointment.status = status;
//     await appointment.save();

//     // ✅ Prepare email content
//     let subject = "";
//     let message = "";

//     if (status === "Confirmed") {
//       subject = "Appointment Confirmation - SocioFix";
//       message = `
//         Dear ${appointment.name},<br><br>
//         Your appointment has been <strong>confirmed</strong> by the service provider <strong>${appointment.service_provider_name}</strong>.<br>
//         They will visit your location at <strong>${appointment.address}</strong> on <strong>${appointment.date}</strong> at <strong>${appointment.time}</strong>.<br><br>
//         Thank you for using SocioFix!<br>
//         <em>- SocioFix Team</em>
//       `;
//     } else if (status === "Cancelled") {
//       subject = "Appointment Cancelled - SocioFix";
//       message = `
//         Dear ${appointment.name},<br><br>
//         Unfortunately, your appointment scheduled on <strong>${appointment.date}</strong> at <strong>${appointment.time}</strong> has been <strong>cancelled</strong> by the service provider <strong>${appointment.service_provider_name}</strong>.<br>
//         We apologize for the inconvenience. You may book a new appointment at your convenience.<br><br>
//         Thank you for understanding.<br>
//         <em>- SocioFix Team</em>
//       `;
//     }

//     // ✅ Send email
//     await sendEmail(appointment.user_email, {
//       subject,
//       html: message,
//     });

//     res.status(200).json({
//       success: true,
//       message: `Appointment ${status.toLowerCase()} and email sent.`,
//     });
//   } catch (error) {
//     console.error("Error in confirmAppointment:", error);
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };



exports.confirmAppointment = async (req, res) => {
  try {
    const { appointmentId } = req.params;
    const { status } = req.body;

    // ✅ Check appointment existence
    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // ✅ Validate status
    if (!["Confirmed", "Cancelled"].includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    // ✅ Update status and save
    appointment.status = status;
    await appointment.save();

    // ✅ Send email using utility
    await notifyUserOnConfirm({
      email: appointment.user_email,
      name: appointment.name,
      date: appointment.date,
      time: appointment.time,
      status: appointment.status,
      providerName: appointment.service_provider_name,
      address: appointment.address,
    });

    res.status(200).json({
      success: true,
      message: `Appointment ${status.toLowerCase()} and email sent.`,
    });
  } catch (error) {
    console.error("Error in confirmAppointment:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};