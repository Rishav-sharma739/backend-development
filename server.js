import express from 'express';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';

const app = express();

// middleware to parse JSON body
app.use(express.json());

// Routes connection
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);



export default app;