const express = require('express');
const connectDB = require('./config/db');
require('dotenv').config();
const cors = require("cors");
const bodyParser = require("body-parser");
//const morgan = require("morgan"); // Logging middleware
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");
const issueRoutes = require("./routes/issueRoutes");
const paymentRoutes = require("./routes/paymentRoutes");

const multer = require("multer");
const helmet = require("helmet");
const mongoose = require("mongoose");
const path = require("path");
//const rateLimit = require("express-rate-limit");
const createAdmin = require("./scripts/createAdmin"); // Import admin creation script

mongoose.connection.once("open", async () => {
  await createAdmin();
});


const app = express();

// Connect Database
connectDB();

// Security Middleware
app.use(helmet());

// CORS Configuration (Allow Dynamic Origins)
// app.use(
//     cors({
//       origin: process.env.CLIENT_URL || "http://localhost:5173",
//       credentials: true,
//     })
//   );

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PATCH", "DELETE","PUT"],
    allowedHeaders: ["Content-Type", "Authorization"],
    exposedHeaders: ["Content-Disposition"], // Allow headers needed for file responses
  })
);


// ✅ Fix: Increase Body Size Limit
//app.use(express.json({ limit: "10mb" })); // Increase JSON size limit
app.use(express.json());
//app.use(express.urlencoded({ extended: true, limit: "10mb" })); // Increase URL-encoded form size
app.use(express.urlencoded({ extended: true }));

// ✅ Fix: Use `multer` middleware for file uploads
const upload = multer();



// app.use(express.json());

// app.use(cors());
// //app.use(morgan("dev")); // Logs HTTP requests
// app.use(bodyParser.json());
// app.use(express.json());


// ✅ Serve Static Files (Uploads)
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/uploads", express.static("uploads"));

app.get('/', (req, res) => {
    res.send('API is running...');
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/appointment", appointmentRoutes);
app.use("/api/service", serviceRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/issue/",issueRoutes);
app.use("/api/payment",paymentRoutes);

// ✅ Global Error Handling Middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: "Server Error", error: err.message });
  });

const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
app.listen(PORT, () => console.log(`Server running on port  http://localhost:${PORT}/`));


