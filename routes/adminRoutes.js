const express = require('express');
const { createStandard, getStandards, deleteStandard, createSubject, getSubjects, deleteSubject } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);
router.use(authorize('admin'));

router.route('/standards')
    .get(getStandards)
    .post(createStandard);

router.route('/standards/:id')
    .delete(deleteStandard);

router.route('/subjects')
    .get(getSubjects)
    .post(createSubject);

router.route('/subjects/:id')
    .delete(deleteSubject);

module.exports = router;
