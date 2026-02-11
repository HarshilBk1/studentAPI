const express = require('express');
const { getTeachers, createTeacher, getTeacher, deleteTeacher } = require('../controllers/teacherController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);
router.get('/', authorize('admin'), getTeachers);
router.post('/create', authorize('admin'), createTeacher);
router.route('/:id')
    .get(getTeacher)
    .delete(authorize('admin'), deleteTeacher);

module.exports = router;
