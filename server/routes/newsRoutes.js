import express from 'express';
import {
  getAllNews,
  getNewsById,
  getNewsBySlug,
  createNews,
  updateNews,
  publishNews,
  deleteNews,
  getTrendingNews,
} from '../controllers/newsController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

/**
 * Public routes (no authentication required)
 */
router.get('/', getAllNews);
router.get('/trending', getTrendingNews);
router.get('/slug/:slug', getNewsBySlug);
router.get('/:id', getNewsById);

/**
 * Protected routes (authentication required)
 */
router.post('/', authenticate, authorize('admin'), createNews);
router.put('/:id', authenticate, updateNews);
router.patch('/:id/publish', authenticate, publishNews);
router.delete('/:id', authenticate, deleteNews);

export default router;
