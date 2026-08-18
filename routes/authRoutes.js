import express from 'express';
import {
    registerUser, loginUser,
    forgotPassword, resetPassword,
    logoutUser
} from '../controllers/authController.js';

const router = express.Router();

// Route endpoints
router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.post('/logout', logoutUser);

export default router;