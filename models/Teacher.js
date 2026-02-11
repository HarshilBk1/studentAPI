const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    employeeId: {
        type: String,
        required: [true, 'Please add an employee ID'],
        unique: true
    },
    subject: {
        type: String,
        required: [true, 'Please add a subject']
    },
    qualification: {
        type: String,
        required: [true, 'Please add qualification']
    },
    phone: {
        type: String,
        maxlength: [20, 'Phone number can not be longer than 20 characters']
    },
    isDeleted: {
        type: Boolean,
        default: false
    },
    deletedAt: {
        type: Date,
        default: null
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Filter out deleted teachers from queries
teacherSchema.pre(/^find/, function () {
    this.where({ isDeleted: { $ne: true } });
});

module.exports = mongoose.model('Teacher', teacherSchema);
