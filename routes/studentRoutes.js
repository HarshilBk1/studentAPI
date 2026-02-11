const express = require('express');
const {
    getDashboard,
    getStudent,
    deleteStudent,
    createStudent
} = require('../controllers/studentController');

const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);


router.post('/', authorize('admin'), createStudent);


router.get('/dashboard', authorize('student'), getDashboard);


router.route('/:id')
    .get(authorize('admin', 'teacher'), getStudent)
    .delete(authorize('admin'), deleteStudent);

module.exports = router;
