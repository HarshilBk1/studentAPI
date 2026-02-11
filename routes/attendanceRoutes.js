const express = require('express');
const {
    markAttendance,
    getStudentAttendance,
    getAttendanceReport,
    getAllStudentsAttendanceStats
} = require('../controllers/attendanceController');

const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.post('/', authorize('admin', 'teacher'), markAttendance);
router.get('/overall-report', authorize('admin', 'teacher'), getAllStudentsAttendanceStats);
router.get('/student/:studentId', getStudentAttendance);
router.get('/report/:studentId', getAttendanceReport);

module.exports = router;
