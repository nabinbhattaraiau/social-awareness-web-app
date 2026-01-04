/**
 * Comment Routes
 * Routes for comment operations
 */

import express from 'express';
import { authenticate } from '../middleware/auth.js';
import {
  getCommentsByCampaign,
  createComment,
  deleteComment,
  updateComment,
} from '../controllers/commentController.js';

const router = express.Router();

// Get all comments for a campaign (public)
router.get('/campaign/:campaignId', getCommentsByCampaign);

// Create a new comment (protected)
router.post('/', authenticate, createComment);

// Update a comment (protected)
router.put('/:commentId', authenticate, updateComment);

// Delete a comment (protected)
router.delete('/:commentId', authenticate, deleteComment);

export default router;
