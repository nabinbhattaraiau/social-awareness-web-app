/**
 * Reaction Model
 * Defines schema for campaign reactions/likes (Instagram-like: like, love, wow, sad, angry)
 */

import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Reaction = sequelize.define(
  'Reaction',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id',
      },
    },
    campaignId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Campaigns',
        key: 'id',
      },
    },
    reactionType: {
      type: DataTypes.ENUM('like', 'love', 'wow', 'sad', 'angry'),
      allowNull: false,
      defaultValue: 'like',
      validate: {
        isIn: {
          args: [['like', 'love', 'wow', 'sad', 'angry']],
          msg: 'Invalid reaction type',
        },
      },
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    timestamps: false,
    tableName: 'Reactions',
  }
);

export default Reaction;
