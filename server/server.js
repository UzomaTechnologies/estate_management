import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import http from 'http'; // Import http module
import { Server } from 'socket.io'; // Import Server from socket.io

// Import route files (will create these soon)
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import propertyRoutes from './routes/propertyRoutes.js';
import utilityRoutes from './routes/utilityRoutes.js';
import mapRoutes from'./routes/mapRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js'; // Import new map routes
// ... other routes will be imported here
import {notFound, errorHandler} from './middleware/errorMiddleware.js'; // Will create this soon



dotenv.config(); // Load environment variables


const app = express();

// Middleware
app.use(cors({
    origin: process.env.FRONT_END_URL || 'http://localhost:3000', 
    credentials:true// Allow requests from the front-end URL (adjust in production)
})); // Enable CORS for all origins (adjust in production)


app.use(express.json()); // Body parser for JSON requests

// Basic Route for testing
app.get('/', (req, res) => {
    res.send('Estate Manager API is running...');
});

// Mount routes (will uncomment/add as we create them)
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/utilities', utilityRoutes);
app.use('/api/map', mapRoutes);
app.use('/api/payments', paymentRoutes);
// app.use('/api/map', mapRoutes);
// app.use('/api/payments', paymentRoutes);
// app.use('/api/alerts', alertRoutes);
// app.use('/api/info', infoRoutes);
// app.use('/api/maintenance', maintenanceRoutes);
// app.use('/api/visitors', visitorRoutes);
// app.use('/api/analytics', analyticsRoutes);
// app.use('/api/vendors', vendorRoutes);
// Error handling middleware (must be after routes)
app.use(notFound);
app.use(errorHandler);

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.IO
const io = new Server(server, {
    cors: {
        origin: process.env.CLIENT_URL || 'http://localhost:3000',
        methods: ["GET", "POST"],
        credentials: true
    }
});

// Make io accessible globally or pass it to controllers
// A common pattern is to attach it to the req object or export it.
// For simplicity in this example, we'll export it and import in controller.
let socketIoInstance;
io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);
    socketIoInstance = io; // Store the instance when a client connects

    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});
const PORT = process.env.PORT || 6000;
connectDB().then(()=>{
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
}); // Connect to MongoDB

export{io, app}