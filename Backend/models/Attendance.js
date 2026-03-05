const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student"
  },
  date: { type: String, required: true },
  status: { type: String, enum: ["Present", "Absent"] },
  markedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
});


attendanceSchema.index({ student: 1, date: 1 }, { unique: true });

module.exports = mongoose.model("Attendance", attendanceSchema);