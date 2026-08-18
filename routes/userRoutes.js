import express from 'express';
import { profileCreation } from '../controllers/userController.js';
import { upload } from '../middleware/multer.js';
import { protectRoute } from '../middleware/authMiddleware.js';

const router = express.Router();


router.post('/create-profile', upload.single('profilePicture'), protectRoute, profileCreation);

export default router;