import express from 'express';
import cors from 'cors';
import 'dotenv/config'
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import adminrouter from './routes/adminRoutes.js';
import authRoutes from './routes/authRoutes.js';
import doctorRouter from './routes/doctorRoutes.js';
import appointmentRouter from './routes/appointmentRoutes.js';
import medicalRecordRouter from './routes/medicalRecordRoutes.js';
import prescriptionRouter from './routes/prescriptionRoutes.js';
import healthMetricRouter from './routes/healthMetricRoutes.js';
import emergencyAlertRouter from './routes/emergencyAlertRoutes.js';
import assistantRouter from './routes/assistantRoutes.js';
import sessionRouter from './routes/sessionRoutes.js';
import deepseekRouter from './routes/deepseekRoutes.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const PORT = process.env.PORT || 3000;

// Start up required services and fail early if DB cannot be reached
(async function init() {
    try {
        // Log a few non-sensitive env flags for debugging (avoid logging secrets)
        console.log('Server starting with env:', {
            NODE_ENV: process.env.NODE_ENV || 'development',
            MONGODB_URI_PRESENT: !!process.env.MONGODB_URI,
            USE_MONGO_MEMORY: !!((process.env.USE_MONGO_MEMORY || '').toString().toLowerCase() === 'true'),
            USE_LOCAL_MONGO: !!((process.env.USE_LOCAL_MONGO || '').toString().toLowerCase() === 'true')
        });
        const connected = await connectDB();
        if (!connected) {
            if ((process.env.NODE_ENV || 'development') === 'production') {
                console.error('Failed to connect to MongoDB. In production this is fatal - exiting.');
                process.exit(1);
            } else {
                console.warn('Failed to connect to MongoDB but running in development. Continuing without DB.');
            }
        }
        await connectCloudinary();
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT} http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error('Initialization failed', err);
        if ((process.env.NODE_ENV || 'development') === 'production') process.exit(1);
    }
})();

// Global error handlers to avoid silent crashes and to get more informative logs in development
process.on('unhandledRejection', (reason, p) => {
    console.error('Unhandled Rejection at Promise', p, 'reason:', reason);
});
process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception thrown', err);
    if ((process.env.NODE_ENV || 'development') === 'production') process.exit(1);
});

// Note: Notification routes commented out until CommonJS/ES module compatibility is resolved
// import notificationRouter from './routes/notificationRoutes.js';
// app.use('/api/notifications', notificationRouter);

// API endpoints
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminrouter);
app.use('/api/doctors', doctorRouter);
app.use('/api/appointments', appointmentRouter);
app.use('/api/medical-records', medicalRecordRouter);
app.use('/api/prescriptions', prescriptionRouter);
app.use('/api/health-metrics', healthMetricRouter);
app.use('/api/emergency-alerts', emergencyAlertRouter);
app.use('/api/assistant', assistantRouter);
app.use('/api/sessions', sessionRouter);
app.use('/api/deepseek', deepseekRouter);

app.get('/', (req, res) => {
    res.send('API is running - Healthcare Management System');
});


// Error handler middleware - return JSON responses for errors
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
});