const jwt = require("jsonwebtoken")
exports.verifyToken = (req, res, next) => {
  const authHeader = req.header("Authorization") || req.header("authorization"); // Check both cases
  //console.log("Auth Header:", authHeader);

  if (!authHeader) {
    console.log("❌ No token found in headers.");
    return res.status(401).json({ message: "Access denied. No token provided." });
  }

  const token = authHeader.split(" ")[1]; // Extracting token
  //console.log("Extracted Token:", token);

  if (!token) {
    return res.status(401).json({ message: "Access denied. Token missing." });
  }else{
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      //console.log("Decoded Token:", decoded); // Debugging decoded user data
      req.user = decoded;
      next();
    } catch (error) {
      console.log("❌ Invalid token:", error.message);
      return res.status(400).json({ message: "Invalid token" });
    }

  }

  
};
