const Attendance = require("../models/Attendance");

exports.studentReport = async (req, res) => {
  const records = await Attendance.find({
    student: req.params.studentId
  });

  const total = records.length;
  const present = records.filter(r => r.status === "Present").length;

  res.json({
    total,
    present,
    absent: total - present,
    percentage: total > 0 ? (present / total) * 100 : 0
  });
};

exports.monthlyReport = async (req, res) => {
  const { month } = req.query;

  const records = await Attendance.find({
    date: { $regex: `^${month}` }
  });

  res.json(records);
};