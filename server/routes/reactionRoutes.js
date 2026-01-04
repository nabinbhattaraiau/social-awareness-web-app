/**
 * Reaction Routes
 * Routes for reaction/like operations
 */

import express from 'express';
import { authenticate } from '../middleware/auth.js';
import {
  getReactionsByCampaign,
  addReaction,
  removeReaction,
  getReactionSummary,
} from '../controllers/reactionController.js';

const router = express.Router();

// Get all reactions for a campaign (public)
router.get('/campaign/:campaignId', getReactionsByCampaign);

// Get reaction summary for a campaign (public)
router.get('/summary/:campaignId', getReactionSummary);

// Add or update a reaction (protected)
router.post('/', authenticate, addReaction);

// Remove a reaction (protected)
router.delete('/:campaignId', authenticate, removeReaction);

export default router;
