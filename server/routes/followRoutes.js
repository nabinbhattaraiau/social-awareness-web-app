/**
 * Follow Routes - API endpoints for social graph operations
 * 
 * POST /api/follows/:userId/follow - Follow a user
 * POST /api/follows/:userId/unfollow - Unfollow a user
 * GET /api/follows/:userId/followers - Get followers list
 * GET /api/follows/:userId/following - Get following list
 * GET /api/follows/:userId/stats - Get follower/following counts
 * GET /api/follows/:userId/check - Check if current user follows target
 */

import express from 'express';
import * as followController from '../controllers/followController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// All follow routes require authentication
router.use(authenticate);

// Follow a user
router.post('/:targetUserId/follow', followController.followUser);

// Unfollow a user
router.post('/:targetUserId/unfollow', followController.unfollowUser);

// Get followers
router.get('/:userId/followers', followController.getFollowers);

// Get following
router.get('/:userId/following', followController.getFollowing);

// Get follow stats
router.get('/:userId/stats', followController.getUserStats);

// Check follow status
router.get('/:targetUserId/check', followController.checkFollowStatus);

export default router;
