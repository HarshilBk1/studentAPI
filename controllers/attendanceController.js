const Attendance = require('../models/Attendance');
const Student = require('../models/Student');


exports.markAttendance = async (req, res, next) => {
    try {
        const { studentId, status, date, remark } = req.body;


        const student = await Student.findById(studentId);
        if (!student) {
            return res.status(404).json({ success: false, error: 'Student not found' });
        }


        const attendanceDate = date ? new Date(date) : new Date();
        attendanceDate.setHours(0, 0, 0, 0);

        const attendance = await Attendance.create({
            student: studentId,
            status,
            date: attendanceDate,
            remark,
            markedBy: req.user.id
        });

        res.status(201).json({ success: true, data: attendance });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ success: false, error: 'Attendance already marked for this student on this date' });
        }
        res.status(400).json({ success: false, error: error.message });
    }
};

exports.getStudentAttendance = async (req, res, next) => {
    try {
        const attendance = await Attendance.find({ student: req.params.studentId }).sort('-date');
        res.status(200).json({ success: true, count: attendance.length, data: attendance });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

exports.getAttendanceReport = async (req, res, next) => {
    try {
        const attendance = await Attendance.find({ student: req.params.studentId });

        const totalDays = attendance.length;
        if (totalDays === 0) {
            return res.status(200).json({
                success: true,
                data: {
                    totalDays: 0,
                    presentDays: 0,
                    percentage: 0
                }
            });
        }

        const presentDays = attendance.filter(record => record.status === 'Present' || record.status === 'Late').length;
        const halfDays = attendance.filter(record => record.status === 'Half-day').length;

        const weightedPresent = presentDays + (halfDays * 0.5);
        const percentage = (weightedPresent / totalDays) * 100;

        res.status(200).json({
            success: true,
            data: {
                totalDays,
                presentDays,
                absentDays: totalDays - presentDays - halfDays,
                halfDays,
                percentage: percentage.toFixed(2)
            }
        });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

exports.getAllStudentsAttendanceStats = async (req, res, next) => {
    try {
        const students = await Student.find().populate('user', 'name');

        const stats = await Promise.all(students.map(async (student) => {
            const attendance = await Attendance.find({ student: student._id });
            const totalDays = attendance.length;

            if (totalDays === 0) {
                return {
                    studentId: student._id,
                    rollNumber: student.rollNumber,
                    name: student.user ? student.user.name : 'Unknown',
                    totalDays: 0,
                    presentDays: 0,
                    percentage: "0.00"
                };
            }

            const presentDays = attendance.filter(record => record.status === 'Present' || record.status === 'Late').length;
            const halfDays = attendance.filter(record => record.status === 'Half-day').length;

            const weightedPresent = presentDays + (halfDays * 0.5);
            const percentage = (weightedPresent / totalDays) * 100;

            return {
                studentId: student._id,
                rollNumber: student.rollNumber,
                name: student.user ? student.user.name : 'Unknown',
                totalDays,
                presentDays: presentDays + halfDays,
                absentDays: totalDays - presentDays - halfDays,
                halfDays,
                percentage: percentage.toFixed(2)
            };
        }));

        res.status(200).json({
            success: true,
            count: stats.length,
            data: stats
        });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};
