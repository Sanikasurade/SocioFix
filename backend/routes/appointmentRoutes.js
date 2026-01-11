// const express = require("express");
// const path = require("path");
// const fs = require("fs");

// const router = express.Router();
// const { bookAppointment,getAppointment,getAppointmentsByServiceProvider, confirmAppointment } = require("../controllers/appointmentController");
// const{ verifyToken }= require("../middleware/auth");
// const upload = require("../middleware/upload"); // Multer middleware
// //const jwt = require("jsonwebtoken")

// router.post("/book",verifyToken,upload.single("issueImage"), bookAppointment);
// router.get('/getAppointments',getAppointment);
// router.get("/providerappointments", getAppointmentsByServiceProvider); 
// router.put("/confirm/:appointmentId", confirmAppointment);

// router.get("/getIssueImage/:filename", (req, res) => {
//     const filename = req.params.filename;
//     const filePath = path.join(__dirname, "../uploads", filename);
  
//     if (!fs.existsSync(filePath)) {
//       return res.status(404).json({ error: "Image not found" });
//     }
  
//     // ✅ Convert Image to Base64
//     const imageBuffer = fs.readFileSync(filePath);
//     const base64Image = imageBuffer.toString("base64");
  
//     res.json({ image: `data:image/jpeg;base64,${base64Image}` });
//   });


// module.exports = router;



const express = require("express");
const path = require("path");
const fs = require("fs");

const router = express.Router();
const {
  bookAppointment,
  getAppointment,
  getAppointmentsByServiceProvider,
  confirmAppointment,
} = require("../controllers/appointmentController");

const { verifyToken } = require("../middleware/auth");
const upload = require("../middleware/upload"); // Multer middleware

// Appointment booking
router.post("/book", verifyToken, upload.single("issueImage"), bookAppointment);

// Fetch appointments
router.get("/getAppointments", getAppointment);
router.get("/providerappointments", getAppointmentsByServiceProvider);

// Confirm and Cancel appointment
//router.put("/confirm/:appointmentId", confirmAppointment); // ✅ Already present
//router.put("/cancel/:appointmentId", cancelAppointment);   // ✅ New cancel route


router.patch("/update-status/:appointmentId", confirmAppointment);
// Get uploaded issue image as Base64
router.get("/getIssueImage/:filename", (req, res) => {
  const filename = req.params.filename;
  const filePath = path.join(__dirname, "../uploads", filename);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: "Image not found" });
  }

  const imageBuffer = fs.readFileSync(filePath);
  const base64Image = imageBuffer.toString("base64");

  res.json({ image: `data:image/jpeg;base64,${base64Image}` });
});

module.exports = router;
