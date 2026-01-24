/**
 * Notification Model - Tracks user notifications for follows, likes, comments, mentions
 * 
 * Fields:
 * - userId: User who receives the notification
 * - type: 'follow', 'like', 'comment', 'mention', 'ad_approval'
 * - senderId: User who triggered the notification
 * - postId: Related post (for likes, comments)
 * - campaignId: Related campaign (for ad approvals)
 * - message: Human-readable notification text
 * - isRead: Whether user has seen the notification
 */

import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const Notification = sequelize.define('Notification', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'Users', key: 'id' },
    },
    type: {
      type: DataTypes.ENUM('follow', 'like', 'comment', 'mention', 'ad_approval'),
      allowNull: false,
    },
    senderId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: 'Users', key: 'id' },
    },
    postId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: 'Posts', key: 'id' },
    },
    campaignId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: 'Campaigns', key: 'id' },
    },
    message: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    isRead: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'Notifications',
    timestamps: false,
  });

  return Notification;
};
