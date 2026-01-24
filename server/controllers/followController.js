/**
 * Follow Controller - Manages follow/unfollow relationships and follower lists
 * 
 * Functions:
 * - followUser: Current user follows another user
 * - unfollowUser: Current user unfollows another user
 * - getFollowers: Get list of users following a profile
 * - getFollowing: Get list of users a profile is following
 */

import { Follow, User } from '../models/index.js';

// Follow a user
export const followUser = async (req, res) => {
  try {
    const userId = req.user.id;
    const { targetUserId } = req.params;

    if (parseInt(targetUserId) === userId) {
      return res.status(400).json({ success: false, message: 'Cannot follow yourself' });
    }

    // Check if target user exists
    const targetUser = await User.findByPk(targetUserId);
    if (!targetUser) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Check if already following
    const existing = await Follow.findOne({
      where: { followerId: userId, followingId: targetUserId },
    });

    if (existing) {
      return res.status(400).json({ success: false, message: 'Already following this user' });
    }

    // Create follow relationship
    await Follow.create({
      followerId: userId,
      followingId: targetUserId,
    });

    // Create notification for target user
    // (You can add notification creation here later)

    res.status(201).json({
      success: true,
      message: `Now following ${targetUser.name}`,
    });
  } catch (err) {
    console.error('Follow user error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Unfollow a user
export const unfollowUser = async (req, res) => {
  try {
    const userId = req.user.id;
    const { targetUserId } = req.params;

    const follow = await Follow.findOne({
      where: { followerId: userId, followingId: targetUserId },
    });

    if (!follow) {
      return res.status(404).json({ success: false, message: 'Not following this user' });
    }

    await follow.destroy();

    res.json({ success: true, message: 'Unfollowed' });
  } catch (err) {
    console.error('Unfollow user error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get followers of a user
export const getFollowers = async (req, res) => {
  try {
    const { userId } = req.params;
    const { limit = 20, offset = 0 } = req.query;

    const followers = await Follow.findAndCountAll({
      where: { followingId: userId },
      include: {
        model: User,
        as: 'follower',
        attributes: ['id', 'name', 'email'],
      },
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']],
    });

    res.json({
      success: true,
      data: followers.rows.map(f => f.follower),
      total: followers.count,
    });
  } catch (err) {
    console.error('Get followers error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get users that a user is following
export const getFollowing = async (req, res) => {
  try {
    const { userId } = req.params;
    const { limit = 20, offset = 0 } = req.query;

    const following = await Follow.findAndCountAll({
      where: { followerId: userId },
      include: {
        model: User,
        as: 'following',
        attributes: ['id', 'name', 'email'],
      },
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']],
    });

    res.json({
      success: true,
      data: following.rows.map(f => f.following),
      total: following.count,
    });
  } catch (err) {
    console.error('Get following error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get follower/following counts for a user
export const getUserStats = async (req, res) => {
  try {
    const { userId } = req.params;

    const followerCount = await Follow.count({
      where: { followingId: userId },
    });

    const followingCount = await Follow.count({
      where: { followerId: userId },
    });

    res.json({
      success: true,
      data: {
        followerId: userId,
        followers: followerCount,
        following: followingCount,
      },
    });
  } catch (err) {
    console.error('Get user stats error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Check if current user follows a target user
export const checkFollowStatus = async (req, res) => {
  try {
    const userId = req.user.id;
    const { targetUserId } = req.params;

    const follow = await Follow.findOne({
      where: { followerId: userId, followingId: targetUserId },
    });

    res.json({
      success: true,
      isFollowing: !!follow,
    });
  } catch (err) {
    console.error('Check follow status error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};
