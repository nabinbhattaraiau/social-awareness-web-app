import express from 'express';
import { body } from 'express-validator';
import { authMiddleware, isAdmin } from '../middleware/auth.js';
import {
  getBusinesses,
  getBusinessById,
  createBusiness,
  updateBusiness,
  deleteBusiness,
} from '../controllers/businessController.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/', getBusinesses);
router.get('/:id', getBusinessById);

router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Business name is required').isLength({ min: 2 }).withMessage('Business name must be at least 2 characters'),
    body('description').optional().trim(),
    body('category').optional().trim(),
    body('offer').optional().trim(),
    body('contact').optional().trim(),
    body('address').optional().trim(),
    body('imageUrl').optional().trim(),
  ],
  createBusiness
);

router.put(
  '/:id',
  [
    body('name').optional().trim().isLength({ min: 2 }).withMessage('Business name must be at least 2 characters'),
    body('description').optional().trim(),
    body('category').optional().trim(),
    body('offer').optional().trim(),
    body('contact').optional().trim(),
    body('address').optional().trim(),
    body('imageUrl').optional().trim(),
  ],
  updateBusiness
);

router.delete('/:id', isAdmin, deleteBusiness);

export default router;
