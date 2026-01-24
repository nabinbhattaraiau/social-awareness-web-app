import User from './User.js';
import Campaign from './Campaign.js';
import Comment from './Comment.js';
import Reaction from './Reaction.js';
import PostFactory from './Post.js';
import FollowFactory from './Follow.js';
import NotificationFactory from './Notification.js';
import News from './News.js';
import Video from './Video.js';
import VideoLike from './VideoLike.js';
import Business from './Business.js';
import sequelize from '../config/database.js';

// Initialize factory-based models
const Post = PostFactory(sequelize);
const Follow = FollowFactory(sequelize);
const Notification = NotificationFactory(sequelize);

// Campaign relationships
User.hasMany(Campaign, {
  foreignKey: 'userId',
  onDelete: 'CASCADE',
});

Campaign.belongsTo(User, {
  foreignKey: 'userId',
});

// Business relationships
User.hasMany(Business, {
  foreignKey: 'userId',
  onDelete: 'CASCADE',
});

Business.belongsTo(User, {
  foreignKey: 'userId',
});

// Campaign comments and reactions
User.hasMany(Comment, {
  foreignKey: 'userId',
  onDelete: 'CASCADE',
});

Comment.belongsTo(User, {
  foreignKey: 'userId',
});

Campaign.hasMany(Comment, {
  foreignKey: 'campaignId',
  onDelete: 'CASCADE',
});

Comment.belongsTo(Campaign, {
  foreignKey: 'campaignId',
});

User.hasMany(Reaction, {
  foreignKey: 'userId',
  onDelete: 'CASCADE',
});

Reaction.belongsTo(User, {
  foreignKey: 'userId',
});

Campaign.hasMany(Reaction, {
  foreignKey: 'campaignId',
  onDelete: 'CASCADE',
});

Reaction.belongsTo(Campaign, {
  foreignKey: 'campaignId',
});

// Social Posts
User.hasMany(Post, {
  foreignKey: 'userId',
  onDelete: 'CASCADE',
});

Post.belongsTo(User, {
  foreignKey: 'userId',
});

Campaign.hasMany(Post, {
  foreignKey: 'campaignId',
  onDelete: 'CASCADE',
});

Post.belongsTo(Campaign, {
  foreignKey: 'campaignId',
});

// Post reactions and comments
Post.hasMany(Reaction, {
  foreignKey: 'postId',
  onDelete: 'CASCADE',
});

Reaction.belongsTo(Post, {
  foreignKey: 'postId',
});

Post.hasMany(Comment, {
  foreignKey: 'postId',
  onDelete: 'CASCADE',
});

Comment.belongsTo(Post, {
  foreignKey: 'postId',
});

// Follow relationships
User.hasMany(Follow, {
  foreignKey: 'followerId',
  onDelete: 'CASCADE',
  as: 'following',
});

User.hasMany(Follow, {
  foreignKey: 'followingId',
  onDelete: 'CASCADE',
  as: 'followers',
});

Follow.belongsTo(User, {
  foreignKey: 'followerId',
  as: 'follower',
});

Follow.belongsTo(User, {
  foreignKey: 'followingId',
  as: 'following',
});

// Notifications
User.hasMany(Notification, {
  foreignKey: 'userId',
  onDelete: 'CASCADE',
});

Notification.belongsTo(User, {
  foreignKey: 'userId',
});

Notification.belongsTo(User, {
  foreignKey: 'senderId',
  as: 'sender',
});

Notification.belongsTo(Post, {
  foreignKey: 'postId',
});

Notification.belongsTo(Campaign, {
  foreignKey: 'campaignId',
});

// News relationships
User.hasMany(News, {
  foreignKey: 'userId',
  onDelete: 'CASCADE',
});

News.belongsTo(User, {
  foreignKey: 'userId',
});

// Video relationships
User.hasMany(Video, {
  foreignKey: 'userId',
  onDelete: 'CASCADE',
});

Video.belongsTo(User, {
  foreignKey: 'userId',
});

Campaign.hasMany(Video, {
  foreignKey: 'campaignId',
  onDelete: 'CASCADE',
});

Video.belongsTo(Campaign, {
  foreignKey: 'campaignId',
  allowNull: true,
});

User.hasMany(VideoLike, {
  foreignKey: 'userId',
  onDelete: 'CASCADE',
});

VideoLike.belongsTo(User, {
  foreignKey: 'userId',
});

Video.hasMany(VideoLike, {
  foreignKey: 'videoId',
  onDelete: 'CASCADE',
});

VideoLike.belongsTo(Video, {
  foreignKey: 'videoId',
});

export { User, Campaign, Comment, Reaction, Post, Follow, Notification, News, Video, VideoLike, Business };
