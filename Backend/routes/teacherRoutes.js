const express = require("express");
const router = express.Router();
const teacherController = require("../controllers/teacherController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");


router.get("/students", authMiddleware, roleMiddleware("teacher"), teacherController.getAssignedStudents);


router.post("/mark-attendance", authMiddleware, roleMiddleware("teacher"), teacherController.markAttendance);

module.exports = router;