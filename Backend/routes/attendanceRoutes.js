const express = require("express");
const router = express.Router();
const attendanceController = require("../controllers/attendanceController");
const authMiddleware = require("../middleware/authMiddleware");

// Student-wise report (accessible to both admin and teacher)
router.get("/student/:studentId", authMiddleware, attendanceController.studentReport);

// Month-wise report
router.get("/monthly", authMiddleware, attendanceController.monthlyReport);

module.exports = router;