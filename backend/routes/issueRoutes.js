
const express = require("express");
const { reportIssue,getIssue,changeStatus,getIssueStatus } = require("../controllers/issueController");
const { verifyToken } = require("../middleware/auth"); // Ensure you are using this middleware
const upload = require("../middleware/upload"); // Multer middleware

const path = require("path");
const fs = require("fs");

const router = express.Router();

router.post("/report", verifyToken,upload.single("issueImage"), reportIssue); // Token verification here
router.get('/getIssues',getIssue);
router.patch("/updateStatus/:id",changeStatus);
router.get("/getIssueStatus",getIssueStatus);



router.get("/getIssueImage/:filename", (req, res) => {
    const filename = req.params.filename;
    const filePath = path.join(__dirname, "../uploads", filename);
  
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: "Image not found" });
    }
  
    // ✅ Convert Image to Base64
    const imageBuffer = fs.readFileSync(filePath);
    const base64Image = imageBuffer.toString("base64");
  
    res.json({ image: `data:image/jpeg;base64,${base64Image}` });
  });


module.exports = router;
