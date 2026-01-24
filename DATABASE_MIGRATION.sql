-- ========================================
-- Platform Expansion Database Migration
-- News & Video Content Management System
-- ========================================

-- Create News table
CREATE TABLE IF NOT EXISTS `News` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) NOT NULL UNIQUE,
  `excerpt` TEXT NOT NULL,
  `content` LONGTEXT NOT NULL,
  `category` ENUM('update', 'tip', 'interview', 'story', 'announcement') DEFAULT 'update',
  `imageUrl` VARCHAR(500),
  `views` INT DEFAULT 0,
  `status` ENUM('draft', 'published', 'archived') DEFAULT 'draft',
  `published` BOOLEAN DEFAULT FALSE,
  `userId` INT NOT NULL,
  `publishedAt` DATETIME,
  `createdAt` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`userId`) REFERENCES `Users`(`id`) ON DELETE CASCADE,
  INDEX `idx_news_status` (`status`),
  INDEX `idx_news_category` (`category`),
  INDEX `idx_news_views` (`views`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Videos table
CREATE TABLE IF NOT EXISTS `Videos` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) NOT NULL UNIQUE,
  `description` TEXT NOT NULL,
  `videoUrl` VARCHAR(500) NOT NULL,
  `thumbnail` VARCHAR(500),
  `category` ENUM('tutorial', 'interview', 'documentary', 'announcement', 'testimonial') DEFAULT 'tutorial',
  `duration` INT,
  `views` INT DEFAULT 0,
  `status` ENUM('draft', 'published', 'archived') DEFAULT 'draft',
  `published` BOOLEAN DEFAULT FALSE,
  `featured` BOOLEAN DEFAULT FALSE,
  `userId` INT NOT NULL,
  `campaignId` INT,
  `publishedAt` DATETIME,
  `createdAt` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`userId`) REFERENCES `Users`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`campaignId`) REFERENCES `Campaigns`(`id`) ON DELETE SET NULL,
  INDEX `idx_video_status` (`status`),
  INDEX `idx_video_category` (`category`),
  INDEX `idx_video_featured` (`featured`),
  INDEX `idx_video_views` (`views`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create VideoLikes table for per-user likes (prevents duplicate likes)
CREATE TABLE IF NOT EXISTS `VideoLikes` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `userId` INT NOT NULL,
  `videoId` INT NOT NULL,
  `createdAt` DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY `uniq_video_like` (`userId`, `videoId`),
  INDEX `idx_video_like_video` (`videoId`),
  FOREIGN KEY (`userId`) REFERENCES `Users`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`videoId`) REFERENCES `Videos`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Verify tables were created
SELECT COUNT(*) as news_count FROM `News`;
SELECT COUNT(*) as video_count FROM `Videos`;
SELECT COUNT(*) as video_like_count FROM `VideoLikes`;

-- ========================================
-- Migration Complete!
-- ========================================
-- Tables created:
-- - News: For article/news content
-- - Videos: For video metadata and YouTube links
-- - VideoLikes: For per-user video likes (prevents duplicate likes and enables counts)
--
-- Relationships:
-- - News.userId → Users.id
-- - Videos.userId → Users.id
-- - Videos.campaignId → Campaigns.id (optional)
--
-- Ready to use News & Video APIs!
-- ========================================
