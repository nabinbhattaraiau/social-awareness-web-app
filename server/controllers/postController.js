/**
 * Post Controller - Handles all post-related operations
 * 
 * Functions:
 * - getPosts: Fetch feed with posts from followed users (paginated)
 * - createPost: Create a new post with text/image
 * - deletePost: Delete own post (admin can delete any)
 * - likePost: Add reaction to post (reuse reaction service)
 */

import { Post, User, Reaction, Comment, Follow } from '../models/index.js';

// Get feed posts with pagination (posts from followed users)
export const getPosts = async (req, res) => {
  try {
    const userId = req.user.id;
    const { limit = 10, offset = 0 } = req.query;

    // Get all follows for this user
    const follows = await Follow.findAll({
      where: { followerId: userId },
      attributes: ['followingId'],
    });

    const followingIds = follows.map(f => f.followingId);
    followingIds.push(userId); // Include own posts

    // Fetch posts from followed users
    const posts = await Post.findAndCountAll({
      where: { userId: followingIds, isAd: false },
      include: [
        {
          model: User,
          attributes: ['id', 'name', 'email'],
        },
        {
          model: Reaction,
          attributes: ['id', 'userId', 'reactionType'],
        },
        {
          model: Comment,
          attributes: ['id', 'userId', 'text'],
          include: {
            model: User,
            attributes: ['id', 'name'],
          },
        },
      ],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    // Parse JSON fields for each post
    const parsedPosts = posts.rows.map(post => {
      const postData = post.toJSON();
      return {
        ...postData,
        hashtags: typeof postData.hashtags === 'string' ? JSON.parse(postData.hashtags || '[]') : (postData.hashtags || []),
        mentions: typeof postData.mentions === 'string' ? JSON.parse(postData.mentions || '[]') : (postData.mentions || []),
      };
    });

    res.json({
      success: true,
      data: parsedPosts,
      total: posts.count,
    });
  } catch (err) {
    console.error('Get posts error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Create a new post
export const createPost = async (req, res) => {
  try {
    const userId = req.user.id;
    const { content, imageUrl, hashtags = [], mentions = [] } = req.body;

    if (!content || content.trim().length === 0) {
      return res.status(400).json({ success: false, message: 'Content is required' });
    }

    const post = await Post.create({
      userId,
      content: content.trim(),
      imageUrl,
      hashtags,
      mentions,
      isAd: false,
    });

    // Fetch with relations
    const fullPost = await Post.findByPk(post.id, {
      include: [
        { model: User, attributes: ['id', 'name', 'email'] },
        { model: Reaction, attributes: ['id', 'userId', 'reactionType'] },
        { model: Comment, attributes: ['id', 'userId', 'content'] },
      ],
    });

    res.status(201).json({
      success: true,
      data: fullPost,
      message: 'Post created successfully',
    });
  } catch (err) {
    console.error('Create post error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Delete a post (owner or admin)
export const deletePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.user.id;
    const role = req.user.role;

    const post = await Post.findByPk(postId);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    if (post.userId !== userId && role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    await post.destroy();
    res.json({ success: true, message: 'Post deleted' });
  } catch (err) {
    console.error('Delete post error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get single post with all interactions
export const getPostById = async (req, res) => {
  try {
    const { postId } = req.params;

    const post = await Post.findByPk(postId, {
      include: [
        {
          model: User,
          attributes: ['id', 'name', 'email'],
        },
        {
          model: Reaction,
          attributes: ['id', 'userId', 'reactionType'],
          include: { model: User, attributes: ['id', 'name'] },
        },
        {
          model: Comment,
          attributes: ['id', 'userId', 'content', 'createdAt'],
          include: { model: User, attributes: ['id', 'name'] },
        },
      ],
    });

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    res.json({ success: true, data: post });
  } catch (err) {
    console.error('Get post error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};
