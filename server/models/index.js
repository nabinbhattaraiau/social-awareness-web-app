/**
 * Model Associations
 * Defines relationships between models
 */

import User from './User.js';
import Campaign from './Campaign.js';
import Comment from './Comment.js';
import Reaction from './Reaction.js';

// One user has many campaigns
User.hasMany(Campaign, {
  foreignKey: 'userId',
  onDelete: 'CASCADE',
});

// Many campaigns belong to one user
Campaign.belongsTo(User, {
  foreignKey: 'userId',
});

// One user has many comments
User.hasMany(Comment, {
  foreignKey: 'userId',
  onDelete: 'CASCADE',
});

// Many comments belong to one user
Comment.belongsTo(User, {
  foreignKey: 'userId',
});

// One campaign has many comments
Campaign.hasMany(Comment, {
  foreignKey: 'campaignId',
  onDelete: 'CASCADE',
});

// Many comments belong to one campaign
Comment.belongsTo(Campaign, {
  foreignKey: 'campaignId',
});

// One user has many reactions
User.hasMany(Reaction, {
  foreignKey: 'userId',
  onDelete: 'CASCADE',
});

// Many reactions belong to one user
Reaction.belongsTo(User, {
  foreignKey: 'userId',
});

// One campaign has many reactions
Campaign.hasMany(Reaction, {
  foreignKey: 'campaignId',
  onDelete: 'CASCADE',
});

// Many reactions belong to one campaign
Reaction.belongsTo(Campaign, {
  foreignKey: 'campaignId',
});

export { User, Campaign, Comment, Reaction };
