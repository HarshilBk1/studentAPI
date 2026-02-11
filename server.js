const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

// Route files
const auth = require('./routes/authRoutes');
const admin = require('./routes/adminRoutes');
const teacher = require('./routes/teacherRoutes');
const student = require('./routes/studentRoutes');
const attendance = require('./routes/attendanceRoutes');

const app = express();

// Body parser
app.use(express.json());

// Mount routers
app.use('/api/v1/auth', auth);
app.use('/api/v1/admin', admin);
app.use('/api/v1/teacher', teacher);
app.use('/api/v1/student', student);
app.use('/api/v1/attendance', attendance);

// Basic route
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to School Management System API' });
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
    console.log(`Error: ${err.message}`);
    // Close server & exit process
    server.close(() => process.exit(1));
});
