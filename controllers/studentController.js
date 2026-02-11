const Student = require('../models/Student');
const User = require('../models/User');


exports.getStudents = async (req, res, next) => {
    try {
        const students = await Student.find().populate('user', 'name email');
        res.status(200).json({ success: true, count: students.length, data: students });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};


exports.createStudent = async (req, res, next) => {
    try {
        // Link to user if userId is provided, else error (usually admin creates user then profile)
        const student = await Student.create(req.body);
        res.status(201).json({ success: true, data: student });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};


exports.getDashboard = async (req, res, next) => {
    try {
        const student = await Student.findOne({ user: req.user.id }).populate('user', 'name email');
        if (!student) {
            return res.status(404).json({ success: false, error: 'Student profile not found' });
        }
        res.status(200).json({ success: true, data: student });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};


exports.getStudent = async (req, res, next) => {
    try {
        const student = await Student.findById(req.params.id).populate('user', 'name email');
        if (!student) {
            return res.status(404).json({ success: false, error: 'Student not found' });
        }
        res.status(200).json({ success: true, data: student });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};


exports.deleteStudent = async (req, res, next) => {
    try {
        const student = await Student.findByIdAndUpdate(req.params.id, {
            isDeleted: true,
            deletedAt: Date.now()
        }, { new: true });

        if (!student) {
            return res.status(404).json({ success: false, error: 'Student profile not found' });
        }

        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};



