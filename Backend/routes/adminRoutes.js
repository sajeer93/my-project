const express = require("express");
const router = express.Router();


const adminController = require("../controllers/adminController");


const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");


router.post("/teacher", authMiddleware, roleMiddleware("admin"), adminController.addTeacher);
router.get("/teachers", authMiddleware, roleMiddleware("admin"), adminController.getTeachers);
router.delete("/teacher/:id", authMiddleware, roleMiddleware("admin"), adminController.deleteTeacher);


router.post("/student", authMiddleware, roleMiddleware("admin"), adminController.addStudent);
router.get("/students", authMiddleware, roleMiddleware("admin"), adminController.getStudents);
router.put("/student/:id", authMiddleware, roleMiddleware("admin"), adminController.updateStudent);
router.delete("/student/:id", authMiddleware, roleMiddleware("admin"), adminController.deleteStudent);

module.exports = router;