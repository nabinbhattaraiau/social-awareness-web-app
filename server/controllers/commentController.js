/**
 * Comment Controller
 * Handles comment operations (create, read, delete)
 */

import { Comment, User } from '../models/index.js';
import sequelize from '../config/database.js';

/**
 * Get all comments for a campaign with user details
 * GET /api/comments/campaign/:campaignId
 */
export const getCommentsByCampaign = async (req, res) => {
  try {
    const { campaignId } = req.params;

    const comments = await Comment.findAll({
      where: { campaignId },
      include: [
        {
          model: User,
          attributes: ['id', 'name', 'email'],
        },
      ],
      order: [['createdAt', 'DESC']],
    });

    res.json({
      success: true,
      data: comments,
      count: comments.length,
    });
  } catch (error) {
    console.error('Error fetching comments:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching comments',
      error: error.message,
    });
  }
};

/**
 * Create a new comment
 * POST /api/comments
 */
export const createComment = async (req, res) => {
  try {
    const { campaignId, text } = req.body;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized: User ID required',
      });
    }

    if (!campaignId || !text) {
      return res.status(400).json({
        success: false,
        message: 'Campaign ID and comment text are required',
      });
    }

    const comment = await Comment.create({
      userId,
      campaignId,
      text,
    });

    // Fetch the comment with user details
    const commentWithUser = await Comment.findByPk(comment.id, {
      include: [
        {
          model: User,
          attributes: ['id', 'name', 'email'],
        },
      ],
    });

    res.status(201).json({
      success: true,
      message: 'Comment created successfully',
      data: commentWithUser,
    });
  } catch (error) {
    console.error('Error creating comment:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating comment',
      error: error.message,
    });
  }
};

/**
 * Delete a comment
 * DELETE /api/comments/:commentId
 */
export const deleteComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const userId = req.user?.id;

    const comment = await Comment.findByPk(commentId);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Comment not found',
      });
    }

    // Check if user is the comment owner or admin
    if (comment.userId !== userId && req.user?.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized: Can only delete your own comments',
      });
    }

    await comment.destroy();

    res.json({
      success: true,
      message: 'Comment deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting comment:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting comment',
      error: error.message,
    });
  }
};

/**
 * Update a comment
 * PUT /api/comments/:commentId
 */
export const updateComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { text } = req.body;
    const userId = req.user?.id;

    const comment = await Comment.findByPk(commentId);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Comment not found',
      });
    }

    // Check if user is the comment owner
    if (comment.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized: Can only edit your own comments',
      });
    }

    await comment.update({ text });

    const updatedComment = await Comment.findByPk(commentId, {
      include: [
        {
          model: User,
          attributes: ['id', 'name', 'email'],
        },
      ],
    });

    res.json({
      success: true,
      message: 'Comment updated successfully',
      data: updatedComment,
    });
  } catch (error) {
    console.error('Error updating comment:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating comment',
      error: error.message,
    });
  }
};
