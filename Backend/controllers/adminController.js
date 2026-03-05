const User = require("../models/User");
const Student = require("../models/Student");

/* ===== TEACHER CRUD ===== */

exports.addTeacher = async (req, res) => {
  const { name, email, password } = req.body;
  const bcrypt = require("bcryptjs");

  const hashed = await bcrypt.hash(password, 10);

  await User.create({
    name,
    email,
    password: hashed,
    role: "teacher"
  });

  res.json({ message: "Teacher added" });
};

exports.getTeachers = async (req, res) => {
  const teachers = await User.find({ role: "teacher" });
  res.json(teachers);
};

exports.deleteTeacher = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "Teacher deleted" });
};

/* ===== STUDENT CRUD ===== */

exports.addStudent = async (req, res) => {
  const { name, rollNumber, teacherId } = req.body;

  await Student.create({
    name,
    rollNumber,
    assignedTeacher: teacherId
  });

  res.json({ message: "Student added" });
};

exports.getStudents = async (req, res) => {
  const students = await Student.find().populate("assignedTeacher");
  res.json(students);
};

exports.updateStudent = async (req, res) => {
  await Student.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Student updated" });
};

exports.deleteStudent = async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Student deleted" });
};