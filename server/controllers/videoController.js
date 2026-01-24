import Video from '../models/Video.js';
import User from '../models/User.js';
import VideoLike from '../models/VideoLike.js';
import sequelize from '../config/database.js';
import jwt from 'jsonwebtoken';

const buildLikeCounts = async (videoIds = []) => {
  if (!videoIds.length) return {};

  const likeRows = await VideoLike.findAll({
    attributes: [
      'videoId',
      [sequelize.fn('COUNT', sequelize.col('videoId')), 'likes'],
    ],
    where: { videoId: videoIds },
    group: ['videoId'],
  });

  return likeRows.reduce((acc, row) => {
    const id = row.get('videoId');
    acc[id] = parseInt(row.get('likes'), 10) || 0;
    return acc;
  }, {});
};

const getLikeMeta = async (videoId, userId) => {
  const likes = await VideoLike.count({ where: { videoId } });
  if (!userId) return { likes, liked: false };

  const liked = await VideoLike.findOne({ where: { videoId, userId } });
  return { likes, liked: Boolean(liked) };
};

const resolveUserId = (req) => {
  if (req.user?.id) return req.user.id;

  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret_key_here');
      return decoded.id;
    } catch (err) {
      return null;
    }
  }

  return null;
};

/**
 * Get all videos with pagination and filtering
 */
export const getAllVideos = async (req, res) => {
  try {
    const { page = 1, limit = 10, category = '', status = 'published', sort = 'recent' } = req.query;
    const numericLimit = parseInt(limit, 10);
    const numericPage = parseInt(page, 10);
    const offset = (numericPage - 1) * numericLimit;
    const userId = resolveUserId(req);

    const where = {};
    if (status) {
      where.status = status;
      if (status === 'published') {
        where.published = true;
      }
    }
    if (category) where.category = category;

    let order = [['publishedAt', 'DESC']];
    if (sort === 'trending') order = [['views', 'DESC']];
    if (sort === 'featured') order = [['featured', 'DESC'], ['publishedAt', 'DESC']];

    const { count, rows } = await Video.findAndCountAll({
      where,
      include: [{ model: User, attributes: ['id', 'name', 'email'] }],
      limit: numericLimit,
      offset,
      order,
    });

    const likeMap = await buildLikeCounts(rows.map((video) => video.id));
    const likedRows = userId
      ? await VideoLike.findAll({
          where: { videoId: rows.map((video) => video.id), userId },
          attributes: ['videoId'],
        })
      : [];

    const likedMap = likedRows.reduce((acc, row) => {
      acc[row.videoId] = true;
      return acc;
    }, {});

    const data = rows.map((video) => ({
      ...video.get({ plain: true }),
      likeCount: likeMap[video.id] || 0,
      liked: likedMap[video.id] || false,
    }));

    res.json({
      success: true,
      data,
      pagination: {
        total: count,
        page: numericPage,
        limit: numericLimit,
        pages: Math.ceil(count / numericLimit),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Get single video by ID
 */
export const getVideoById = async (req, res) => {
  try {
    const { id } = req.params;

    const video = await Video.findByPk(id, {
      include: [{ model: User, attributes: ['id', 'name', 'email'] }],
    });

    if (!video) {
      return res.status(404).json({ success: false, message: 'Video not found' });
    }

    // Increment views
    await video.update({ views: video.views + 1 });

    const userId = resolveUserId(req);
    const likeMeta = await getLikeMeta(video.id, userId);
    const payload = { ...video.get({ plain: true }), likeCount: likeMeta.likes, liked: likeMeta.liked };

    res.json({ success: true, data: payload });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Get video by slug
 */
export const getVideoBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const video = await Video.findOne({
      where: { slug, status: 'published' },
      include: [{ model: User, attributes: ['id', 'name', 'email'] }],
    });

    if (!video) {
      return res.status(404).json({ success: false, message: 'Video not found' });
    }

    // Increment views
    await video.update({ views: video.views + 1 });

    const userId = resolveUserId(req);
    const likeMeta = await getLikeMeta(video.id, userId);
    const payload = { ...video.get({ plain: true }), likeCount: likeMeta.likes, liked: likeMeta.liked };

    res.json({ success: true, data: payload });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Create new video (Admin/Content creators)
 */
export const createVideo = async (req, res) => {
  try {
    const { title, description, videoUrl, thumbnail, category, duration } = req.body;
    const userId = req.user.id;

    // Generate slug from title
    const slug = title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');

    const video = await Video.create({
      title,
      slug: `${slug}-${Date.now()}`,
      description,
      videoUrl,
      thumbnail,
      category,
      duration,
      userId,
    });

    res.status(201).json({ success: true, data: video, message: 'Video created successfully' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

/**
 * Update video
 */
export const updateVideo = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, videoUrl, thumbnail, category, duration, status } = req.body;

    const video = await Video.findByPk(id);
    if (!video) {
      return res.status(404).json({ success: false, message: 'Video not found' });
    }

    // Check authorization
    if (video.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to update this video' });
    }

    await video.update({
      title,
      description,
      videoUrl,
      thumbnail,
      category,
      duration,
      status,
      publishedAt: status === 'published' && !video.publishedAt ? new Date() : video.publishedAt,
    });

    res.json({ success: true, data: video, message: 'Video updated successfully' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

/**
 * Publish/unpublish video
 */
export const publishVideo = async (req, res) => {
  try {
    const { id } = req.params;
    const { published } = req.body;

    const video = await Video.findByPk(id);
    if (!video) {
      return res.status(404).json({ success: false, message: 'Video not found' });
    }

    // Only admins and author can publish
    if (video.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    await video.update({
      published,
      status: published ? 'published' : 'draft',
      publishedAt: published ? new Date() : null,
    });

    res.json({ success: true, data: video });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

/**
 * Feature/unfeature video
 */
export const featureVideo = async (req, res) => {
  try {
    const { id } = req.params;
    const { featured } = req.body;

    const video = await Video.findByPk(id);
    if (!video) {
      return res.status(404).json({ success: false, message: 'Video not found' });
    }

    // Only admins can feature
    if (req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    await video.update({ featured });
    res.json({ success: true, data: video });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

/**
 * Delete video
 */
export const deleteVideo = async (req, res) => {
  try {
    const { id } = req.params;

    const video = await Video.findByPk(id);
    if (!video) {
      return res.status(404).json({ success: false, message: 'Video not found' });
    }

    // Check authorization
    if (video.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this video' });
    }

    await video.destroy();

    res.json({ success: true, message: 'Video deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Get featured videos
 */
export const getFeaturedVideos = async (req, res) => {
  try {
    const { limit = 5 } = req.query;

    const videos = await Video.findAll({
      where: { status: 'published', featured: true },
      include: [{ model: User, attributes: ['id', 'name', 'email'] }],
      limit: parseInt(limit),
      order: [['publishedAt', 'DESC']],
    });

    res.json({ success: true, data: videos });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Get trending videos
 */
export const getTrendingVideos = async (req, res) => {
  try {
    const { limit = 5 } = req.query;

    const videos = await Video.findAll({
      where: { status: 'published' },
      include: [{ model: User, attributes: ['id', 'name', 'email'] }],
      order: [['views', 'DESC']],
      limit: parseInt(limit),
    });

    res.json({ success: true, data: videos });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const toggleVideoLike = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const video = await Video.findByPk(id);
    if (!video || video.status === 'archived') {
      return res.status(404).json({ success: false, message: 'Video not found' });
    }

    const existing = await VideoLike.findOne({ where: { videoId: id, userId } });
    let liked;

    if (existing) {
      await existing.destroy();
      liked = false;
    } else {
      await VideoLike.create({ videoId: id, userId });
      liked = true;
    }

    const likeMeta = await getLikeMeta(id, userId);

    res.json({
      success: true,
      liked,
      likes: likeMeta.likes,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getVideoLikes = async (req, res) => {
  try {
    const { id } = req.params;
    const likeMeta = await getLikeMeta(id, resolveUserId(req));

    res.json({ success: true, likes: likeMeta.likes, liked: likeMeta.liked });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
