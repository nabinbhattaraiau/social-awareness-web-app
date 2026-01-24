/**
 * Post Routes - API endpoints for social feed operations
 * 
 * GET  /api/posts - Get feed posts (paginated)
 * POST /api/posts - Create a new post
 * GET  /api/posts/:postId - Get single post
 * DELETE /api/posts/:postId - Delete a post
 */

import express from 'express';
import * as postController from '../controllers/postController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// All post routes require authentication
router.use(authenticate);

// Get feed posts
router.get('/', postController.getPosts);

// Create a post
router.post('/', postController.createPost);

// Get single post
router.get('/:postId', postController.getPostById);

// Delete a post
router.delete('/:postId', postController.deletePost);

export default router;
