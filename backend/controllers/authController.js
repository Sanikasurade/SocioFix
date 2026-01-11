// const User = require("../models/user");
// const sendEmail = require("../utils/sendEmail");
// const crypto = require("crypto");

// exports.registerUser = async (req, res) => {
//   try {
//     const { name, email, password, phone, role, flatNumber, buildingNumber, serviceName, experience,aadharCard } = req.body;

//     const existingUser = await User.findOne({ email });
//     if (existingUser) return res.status(400).json({ message: "Email already exists" });

//     const verificationCode = crypto.randomInt(100000, 999999).toString();

//     const newUser = new User({
//       name,
//       email,
//       password,
//       phone,
//       role,
//       flatNumber,
//       buildingNumber,
//       serviceName,
//       experience,
//       // availability,
//       // pricing,
//       aadharCard,
//       verificationCode,
//     });

//     await newUser.save();
//     await sendEmail(email, "Verify Your Email", `Your verification code is: ${verificationCode}`);

//     res.status(200).json({ message: "Verification email sent", email });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error });
//   }
// };

// exports.verifyEmail = async (req, res) => {
//   try {
//     const { email, verificationCode } = req.body;

//     const user = await User.findOne({ email, verificationCode });
//     if (!user) return res.status(400).json({ message: "Invalid code" });

//     user.isVerified = true;
//     user.verificationCode = null;
//     await user.save();

//     res.status(200).json({ message: "Email verified successfully" });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error });
//   }
// };

// const User = require("../models/user");
// const sendEmail = require("../utils/sendEmail");
// const crypto = require("crypto");
// const bcrypt = require("bcrypt");

// exports.registerUser = async (req, res) => {
//   try {
//     const { name, email, password, phone, role, flatNumber, buildingNumber, serviceName, experience, aadharCard } = req.body;

//     const existingUser = await User.findOne({ email });
//     if (existingUser) return res.status(400).json({ message: "Email already exists" });

//     // Hash the password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     const verificationCode = crypto.randomInt(100000, 999999).toString();

//     const newUser = new User({
//       name,
//       email,
//       password: hashedPassword,  // Store the hashed password
//       phone,
//       role,
//       flatNumber,
//       buildingNumber,
//       serviceName,
//       experience,
//       aadharCard,
//       verificationCode,
//     });

//     await newUser.save();
//     await sendEmail(email, "Verify Your Email", `Your verification code is: ${verificationCode}`);

//     res.status(200).json({ message: "Verification email sent", email });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error });
//   }
// };

// exports.verifyEmail = async (req, res) => {
//   try {
//     const { email, verificationCode } = req.body;

//     const user = await User.findOne({ email, verificationCode });
//     if (!user) return res.status(400).json({ message: "Invalid code" });

//     user.isVerified = true;
//     user.verificationCode = null;
//     await user.save();

//     res.status(200).json({ message: "Email verified successfully" });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error });
//   }
// };

// const User = require("../models/user");
// const sendEmail = require("../utils/sendEmail");
// const crypto = require("crypto");
// const bcrypt = require("bcrypt");
// const jwt = require("jsonwebtoken");

// // ✅ Register User
// exports.registerUser = async (req, res) => {
//   try {
//     const { name, email, password, phone, role, flatNumber, buildingNumber, serviceName, experience, aadharCard } = req.body;

//     const existingUser = await User.findOne({ email });
//     if (existingUser) return res.status(400).json({ message: "Email already exists" });

//     // Hash the password
//     const hashedPassword = await bcrypt.hash(password, 10);
//     const verificationCode = crypto.randomInt(100000, 999999).toString();

//     // Auto-verify residents, but service providers require manual approval
//     const isVerified = role === "Service Provider" ? false : true;
//     const isApproved = role === "Service Provider" ? false : true; // Only service providers need admin approval

//     const newUser = new User({
//       name,
//       email,
//       password: hashedPassword,
//       phone,
//       role: role || "Society Member", // Default role
//       flatNumber,
//       buildingNumber,
//       serviceName,
//       experience,
//       aadharCard,
//       verificationCode,
//       isVerified,
//       isApproved,
//     });

//     await newUser.save();
//     await sendEmail(email, "Verify Your Email", `Your verification code is: ${verificationCode}`);

//     res.status(200).json({ message: "Verification email sent", email });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };

// // ✅ Verify Email with Code
// exports.verifyEmail = async (req, res) => {
//   try {
//     const { email, verificationCode } = req.body;

//     const user = await User.findOne({ email, verificationCode });
//     if (!user) return res.status(400).json({ message: "Invalid verification code" });

//     user.isVerified = true;
//     user.verificationCode = null; // Remove verification code after success
//     await user.save();

//     res.status(200).json({ message: "Email verified successfully" });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };

// // ✅ Admin Manually Approves Service Provider
// exports.approveServiceProvider = async (req, res) => {
//   try {
//     const { email } = req.body;
//     const adminToken = req.headers.authorization?.split(" ")[1]; // Extract token

//     if (!adminToken) return res.status(403).json({ message: "Unauthorized: No token provided" });

//     // Verify Admin Token
//     const decoded = jwt.verify(adminToken, process.env.ADMIN_SECRET);
//     if (decoded.role !== "Admin") {
//       return res.status(403).json({ message: "Unauthorized: Only admin can approve" });
//     }

//     const user = await User.findOne({ email, role: "Service Provider" });
//     if (!user) return res.status(404).json({ message: "Service Provider not found" });

//     user.isApproved = true;
//     await user.save();

//     res.status(200).json({ message: "Service Provider approved successfully" });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };

// // ✅ Login User
// exports.loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json({ message: "User not found" });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

//     // JWT token for authentication
//     const token = jwt.sign(
//       { id: user._id, role: user.role },
//       process.env.JWT_SECRET,
//       { expiresIn: "7d" }
//     );

//     res.status(200).json({ message: "Login successful", token, user });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };


const User = require("../models/user");
const sendEmail = require("../utils/sendEmail");
const OTP = require("../models/otp");
const sendOtpEmail = require("../utils/sendOtpEmail");
const crypto = require("crypto");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { body, validationResult } = require("express-validator");
const mongoose = require("mongoose");

// ✅ Validation Middleware
exports.validateRegisterUser = [
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Invalid email format"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
  body("phone").matches(/^\d{10}$/).withMessage("Invalid phone number"),
  body("role").isIn(["Society Member", "Service Provider", "Admin"]).withMessage("Invalid role"),
  body("flatNumber").isAlphanumeric().withMessage("Invalid flat number").optional(),
  body("buildingNumber").isAlphanumeric().withMessage("Invalid building number").optional(),
];

exports.validateVerifyEmail = [
  body("email").isEmail().withMessage("Invalid email format"),
  body("verificationCode").isNumeric().withMessage("Invalid verification code"),
];

exports.validateLoginUser = [
  body("email").isEmail().withMessage("Invalid email format"),
  body("password").notEmpty().withMessage("Password is required"),
  body("role").isIn(["Society Member", "Service Provider", "Admin"]).withMessage("Invalid role"),
  //body("role").notEmpty().withMessage("Role is required"),
];

// ✅ Register User
exports.registerUser = async (req, res) => {
  //console.log("Request Body:", req.body);
  //console.log("Uploaded File:", req.file); // Debugging log

  // if (req.file) {
  //   console.log("Aadhaar Card Path:", req.file.path);
  // } else {
  //   console.log("No Aadhaar Card Uploaded!");
  // }


  //console.log("Request Body:", req.body);
  // Check validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()){
    //console.log("Validation Errors:", errors.array()); // Logs errors in the terminal
     return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { name, email, password, phone, role, flatNumber, buildingNumber, serviceName, experience} = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already exists" });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    const verificationCode = crypto.randomInt(100000, 999999).toString();

    // Auto-verify non-service providers
    //const isVerified = role === "Service Provider" ? false : true;
    const isApproved = role === "Service Provider" ? false : true; 

  //   // Aadhaar card file path
  //   let aadharCardPath = "";
  //   if (req.file) {
  //     aadharCardPath = req.file.path; // Store file path
  //   }

    // Aadhaar card is mandatory for Service Providers
   if (role === "Service Provider" && !req.file) {
     return res.status(400).json({ message: "Aadhaar card is required for Service Providers" });
   }

    // const newUser = new User({
    //   name,
    //   email,
    //   password: hashedPassword,
    //   phone,
    //   role: role || "Society Member", // Default role
    //   flatNumber,
    //   buildingNumber,
    //   serviceName,
    //   experience,
    //   aadharCard:req.file ? req.file.path : null,
    //   verificationCode,
    //   isVerified,
    //   isApproved,
    // });

    let userData = {
      name,
      email,
      password: hashedPassword,
      phone,
      role: role || "Society Member", // Default role
      flatNumber,
      buildingNumber,
      serviceName,
      experience,
      verificationCode,
      isVerified:false,
      isApproved,
    };

    // ✅ Only add Aadhaar if role is "Service Provider"
    if (role === "Service Provider" && req.file) {
      userData.aadharCard = req.file.path;
    }

    const newUser = new User(userData);
    await newUser.save();

   // await newUser.save();
    await sendEmail(email, "Verify Your Email", `Your verification code is: ${verificationCode}`);

    res.status(200).json({ success: true, message: "Verification email sent", email });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ Verify Email with Code
exports.verifyEmail = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const { email, verificationCode } = req.body;

    const user = await User.findOne({ email, verificationCode });
    if (!user) return res.status(400).json({ message: "Invalid verification code" });

    user.isVerified = true;
    user.verificationCode = null; 
    await user.save();

    res.status(200).json({ message: "Email verified successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ Admin Approves Service Provider
exports.approveServiceProvider = async (req, res) => {
  try {
    const { email } = req.body;
    const adminToken = req.headers.authorization?.split(" ")[1];

    if (!adminToken) return res.status(403).json({ message: "Unauthorized: No token provided" });

    const decoded = jwt.verify(adminToken, process.env.ADMIN_SECRET);
    if (decoded.role !== "Admin") {
      return res.status(403).json({ message: "Unauthorized: Only admin can approve" });
    }

    const user = await User.findOne({ email, role: "Service Provider" });
    if (!user) return res.status(404).json({ message: "Service Provider not found" });

    user.isApproved = true;
    await user.save();

    res.status(200).json({ message: "Service Provider approved successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// // ✅ Login User
// exports.loginUser = async (req, res) => {
//   const errors = validationResult(req);
//   if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json({ message: "User not found" });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

//     if (user.role === "Service Provider" && !user.isApproved) {
//       return res.status(403).json({ message: "Your account is pending approval." });
//   }

//     const token = jwt.sign(
//       { id: user._id, role: user.role },
//       process.env.JWT_SECRET,
//       { expiresIn: "1d" }
//     );
//     res.status(200).json({ message: "Login successful", token, user });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };

// ✅ Login User
exports.loginUser = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const { email, password,role} = req.body;

    //console.log("Received Login Request:", { email, password,role});

    if (!email || !password || !role) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await User.findOne({ email: req.body.email});
    if (!user) return res.status(400).json({ message: "User not found" });

    //console.log("Stored User Role:", user.role);
    //const userRole = user.role.replace(/-/g, " "); // Replace all dashes with spaces

    //const userRole = user.role; 
    if(role !== user.role){
      //return res.status(400).json({ message: `Invalid role selected. Expected: ${user.role}, Received: ${role}` });
      return res.status(400).json({ message: `Invalid role selected.` });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });


    if (!user.isVerified) {
      return res.status(403).json({ message: "Your account is not verified." });
    }
    if (user.role === "Society Member" && !user.isVerified) {
      return res.status(403).json({ message: "Your Email is Not verified." });
    }


    if (user.role === "Service Provider" && !user.isApproved && user.isVerified) {
      return res.status(403).json({ message: "Your account is pending approval." });
    }

    // if (!process.env.JWT_SECRET) {
    //   return res.status(500).json({ message: "Server configuration error: Missing JWT_SECRET" });
    // }
    //console.log("JWT Secret:", process.env.JWT_SECRET);
    const token = jwt.sign(
      { _id: user._id, email: user.email,role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );
    //console.log("Generated Token:", token); // ✅ Debugging
    //console.log(user.role);
    // Define redirect route based on role
    // let redirectTo = "/";
    // if (user.role === "Admin") redirectTo = "/admin-dashboard";
    // else if (user.role === "Service Provider") redirectTo = "/service-provider-dashboard";
    // Users (society members) will remain on "/"

    res.status(200).json({
      message: "Login successful",
      token,
      user,//: { id: user._id, name: user.name, email: user.email, role: user.role },
      //redirectTo
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


// Generate OTP and send email
exports.forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // OTP expires in 10 minutes

    await OTP.create({ email, otp, expiresAt });

    await sendOtpEmail(email, "Password Reset OTP", `Your OTP is ${otp}`);

    res.json({ message: "OTP sent successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

exports.verifyOTP = async (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
      return res.status(400).json({ message: "Email and OTP are required" });
  }

  //console.log("Received:", { email, otp }); // Debugging

  try {
      const otpRecord = await OTP.findOne({ email, otp });

      if (!otpRecord) {
          return res.status(400).json({ message: "Invalid OTP" });
      }

      if (new Date() > otpRecord.expiresAt) {
          await OTP.deleteOne({ email }); // Cleanup expired OTP
          return res.status(400).json({ message: "OTP has expired" });
      }

      await OTP.findOneAndDelete({ email, otp }); // Remove OTP after verification

      return res.json({ message: "OTP verified successfully" });

  } catch (error) {
      console.error("Error verifying OTP:", error);
      return res.status(500).json({ message: "Server Error" });
  }
};


exports.resetPassword = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }

    //console.log("Received Reset Request:", { email, password }); // Debugging

    try {
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        user.password = hashedPassword;
        await user.save();

        res.json({ message: "Password reset successfully" });
    } catch (error) {
        console.error("Error resetting password:", error);
        res.status(500).json({ message: "Server Error" });
    }
};

// ✅ Logout User (Destroy Session)
// exports.logoutUser = (req, res) => {
//   req.session.destroy((err) => {
//     if (err) return res.status(500).json({ message: "Logout failed", error: err.message });

//     res.clearCookie("connect.sid"); // Clear session cookie
//     res.status(200).json({ message: "Logout successful" });
//   });
// };
exports.getUserById = async (req, res) => {
  try {
    //console.log("Fetching user with ID:", req.params.id); // Debugging

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    const user = await User.findById(req.params.id).select("name");
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (error) {
    console.error("Server Error:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


// exports.logoutUser = (req, res) => {
//   res.clearCookie("token").status(200).json({ message: "Logged out successfully" });
// };
