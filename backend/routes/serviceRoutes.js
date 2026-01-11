const express = require("express");
const router = express.Router();

const { getPlumbers,getElectricians,getHandymans } = require("../controllers/serviceController");

// Route to get plumbers
router.get("/plumbers", getPlumbers);
router.get("/electricians",getElectricians);
router.get("/handymans",getHandymans);

module.exports = router;