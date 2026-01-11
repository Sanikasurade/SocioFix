const express = require("express");
const { getPendingProviders, approveProvider,getUsers,updateApprovalStatus,getAadharImage } = require("../controllers/admincontroller");

const path = require("path");
const fs = require("fs");

const router = express.Router();

// router.get("/pending-providers", getPendingProviders);
// router.put("/approve/:id", approveProvider);

router.get("/service-providers", getUsers);
router.get("/society-members", getUsers);
router.patch("/update-service-providers/:id", updateApprovalStatus);

// router.get("/get-aadhar/:filename", getAadharImage);


router.get("/get-aadhar/:filename", (req, res) => {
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
