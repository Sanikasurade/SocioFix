// const express = require("express");
// const { registerUser, verifyEmail , loginUser,approveServiceProvider } = require("../controllers/authController");

// const router = express.Router();

// router.post("/register", registerUser);
// router.post("/verify-email", verifyEmail);
// router.post("/approve-service-provider", approveServiceProvider);
// router.post("/login", loginUser);

// module.exports = router;

const express = require("express");
const upload = require("../middleware/upload"); // Multer middleware
const { verifyToken } = require("../middleware/auth");
const { 
  registerUser, validateRegisterUser, 
  verifyEmail, validateVerifyEmail, 
  loginUser, validateLoginUser, 
  forgotPassword, verifyOTP, resetPassword,
  logoutUser,getUserById
} = require("../controllers/authController");

const router = express.Router();

router.post("/register", upload.single("aadharCard"), validateRegisterUser, registerUser);
router.post("/verify-email", validateVerifyEmail, verifyEmail);
router.post("/login", validateLoginUser, loginUser);
router.post("/forgot-password", forgotPassword);
router.post("/verify-otp", verifyOTP);
router.post("/reset-password", resetPassword);
router.get("/users/:id", getUserById);

//router.post("/logout", logoutUser);

module.exports = router;

