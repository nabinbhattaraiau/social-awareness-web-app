/**
 * Post Model - Represents user-generated content in the social feed
 * 
 * Fields:
 * - userId: Reference to the user who created the post
 * - content: Text caption or description
 * - imageUrl: Optional URL to image/video
 * - hashtags: Array of hashtags for searchability
 * - mentions: Array of mentioned user IDs
 * - isAd: Flag indicating if this is an advertisement
 * - campaignId: Reference to campaign if this is an ad
 * - createdAt: Timestamp of creation
 */

import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const Post = sequelize.define('Post', {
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
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: { len: [1, 5000] },
    },
    imageUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    hashtags: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: [],
    },
    mentions: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: [],
    },
    isAd: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    campaignId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: 'Campaigns', key: 'id' },
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'Posts',
    timestamps: true,
  });

  return Post;
};
