/**
 * Follow Model - Represents social connections between users
 * 
 * A follow relationship allows a user (follower) to see posts from another user (following).
 * Fields:
 * - followerId: User ID of the person following
 * - followingId: User ID of the person being followed
 */

import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const Follow = sequelize.define('Follow', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    followerId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'Users', key: 'id' },
    },
    followingId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'Users', key: 'id' },
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'Follows',
    timestamps: true,
    indexes: [
      { unique: true, fields: ['followerId', 'followingId'] }, // Prevent duplicate follows
    ],
  });

  return Follow;
};
