const Standard = require('../models/Standard');
const Subject = require('../models/Subject');


exports.createStandard = async (req, res, next) => {
    try {
        const standard = await Standard.create(req.body);
        res.status(201).json({ success: true, data: standard });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};


exports.getStandards = async (req, res, next) => {
    try {
        const standards = await Standard.find();
        res.status(200).json({ success: true, data: standards });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// @desc    Create a new subject
// @route   POST /api/v1/admin/subjects
// @access  Private/Admin
exports.createSubject = async (req, res, next) => {
    try {
        const subject = await Subject.create(req.body);
        res.status(201).json({ success: true, data: subject });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// @desc    Get all subjects
// @route   GET /api/v1/admin/subjects
// @access  Private/Admin
exports.getSubjects = async (req, res, next) => {
    try {
        const subjects = await Subject.find().populate('teacher', 'employeeId');
        res.status(200).json({ success: true, data: subjects });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};


exports.deleteStandard = async (req, res, next) => {
    try {
        const standard = await Standard.findByIdAndUpdate(req.params.id, {
            isDeleted: true,
            deletedAt: Date.now()
        }, { new: true });

        if (!standard) {
            return res.status(404).json({ success: false, error: 'Standard not found' });
        }

        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

exports.deleteSubject = async (req, res, next) => {
    try {
        const subject = await Subject.findByIdAndUpdate(req.params.id, {
            isDeleted: true,
            deletedAt: Date.now()
        }, { new: true });

        if (!subject) {
            return res.status(404).json({ success: false, error: 'Subject not found' });
        }

        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

