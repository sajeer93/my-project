const Student = require("../models/Student");
const Attendance = require("../models/Attendance");

exports.getAssignedStudents = async (req, res) => {
  const students = await Student.find({
    assignedTeacher: req.user.id
  });

  res.json(students);
};

exports.markAttendance = async (req, res) => {
  const { studentId, date, status } = req.body;

  try {
    await Attendance.create({
      student: studentId,
      date,
      status,
      markedBy: req.user.id
    });

    res.json({ message: "Attendance marked" });
  } catch (err) {
    res.status(400).json({ message: "Already marked for this date" });
  }
};