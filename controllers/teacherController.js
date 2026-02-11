const Teacher = require('../models/Teacher');
const User = require('../models/User');

exports.getTeachers = async (req, res, next) => {
    try {
        const teachers = await Teacher.find().populate('user', 'name email');
        res.status(200).json({ success: true, count: teachers.length, data: teachers });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

exports.createTeacher = async (req, res, next) => {
    try {
        const teacher = await Teacher.create(req.body);
        res.status(201).json({ success: true, data: teacher });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

exports.getTeacher = async (req, res, next) => {
    try {
        const teacher = await Teacher.findById(req.params.id).populate('user', 'name email');
        if (!teacher) {
            return res.status(404).json({ success: false, error: 'Teacher not found' });
        }
        res.status(200).json({ success: true, data: teacher });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

exports.deleteTeacher = async (req, res, next) => {
    try {
        const teacher = await Teacher.findByIdAndUpdate(req.params.id, {
            isDeleted: true,
            deletedAt: Date.now()
        }, { new: true });

        if (!teacher) {
            return res.status(404).json({ success: false, error: 'Teacher profile not found' });
        }

        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

