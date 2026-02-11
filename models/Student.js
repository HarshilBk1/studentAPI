const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    rollNumber: {
        type: String,
        required: [true, 'Please add a roll number'],
        unique: true
    },
    class: {
        type: String,
        required: [true, 'Please add a class']
    },
    fatherName: {
        type: String,
        required: [true, "Please add father's name"]
    },
    address: {
        type: String,
        required: [true, 'Please add an address']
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

// Filter out deleted students from queries
studentSchema.pre(/^find/, function () {
    this.where({ isDeleted: { $ne: true } });
});

module.exports = mongoose.model('Student', studentSchema);
