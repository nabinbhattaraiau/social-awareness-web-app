import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const VideoLike = sequelize.define(
  'VideoLike',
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
    videoId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Videos',
        key: 'id',
      },
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    timestamps: false,
    tableName: 'VideoLikes',
    indexes: [
      {
        unique: true,
        fields: ['userId', 'videoId'],
      },
    ],
  }
);

export default VideoLike;
