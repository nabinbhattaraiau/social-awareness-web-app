import express from 'express';
import {
  getAllVideos,
  getVideoById,
  getVideoBySlug,
  createVideo,
  updateVideo,
  publishVideo,
  featureVideo,
  deleteVideo,
  getFeaturedVideos,
  getTrendingVideos,
  toggleVideoLike,
  getVideoLikes,
} from '../controllers/videoController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

/**
 * Public routes (no authentication required)
 */
router.get('/', getAllVideos);
router.get('/trending', getTrendingVideos);
router.get('/featured', getFeaturedVideos);
router.get('/slug/:slug', getVideoBySlug);
router.get('/:id/likes', getVideoLikes);
router.get('/:id', getVideoById);

/**
 * Protected routes (authentication required)
 */
router.post('/', authenticate, authorize('admin'), createVideo);
router.put('/:id', authenticate, updateVideo);
router.patch('/:id/publish', authenticate, publishVideo);
router.patch('/:id/feature', authenticate, authorize('admin'), featureVideo);
router.post('/:id/like', authenticate, toggleVideoLike);
router.delete('/:id', authenticate, deleteVideo);

export default router;
