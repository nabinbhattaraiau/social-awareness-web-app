import express from 'express';
import { authMiddleware, isAdmin } from '../middleware/auth.js';
import { getAllUsers, updateUserRole, getAllCampaigns } from '../controllers/adminController.js';
import { body } from 'express-validator';

const router = express.Router();

router.use(authMiddleware, isAdmin);

router.get('/users', getAllUsers);

router.put(
  '/users/:id/role',
  [body('role').isIn(['user', 'small_business', 'admin']).withMessage('Invalid role')],
  updateUserRole
);

router.get('/campaigns', getAllCampaigns);

export default router;
