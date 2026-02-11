const mongoose = require('mongoose');

const standardSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a standard name (e.g., Class 10)'],
        unique: true
    },
    description: {
        type: String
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

// Filter out deleted standards from queries
standardSchema.pre(/^find/, function (next) {
    this.find({ isDeleted: { $ne: true } });
    next();
});

module.exports = mongoose.model('Standard', standardSchema);
