const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.ObjectId,
        ref: 'Student',
        required: true
    },
    date: {
        type: Date,
        default: Date.now,
        required: true
    },
    status: {
        type: String,
        enum: ['Present', 'Absent', 'Late', 'Half-day'],
        default: 'Present'
    },
    markedBy: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    remark: String
}, { timestamps: true });

// Prevent duplicate attendance for the same student on the same day (ignoring time part for date)
// We might want to handle this in controller more gracefully, but index helps.
attendanceSchema.index({ student: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Attendance', attendanceSchema);
