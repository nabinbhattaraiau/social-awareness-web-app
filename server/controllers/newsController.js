import News from '../models/News.js';
import User from '../models/User.js';

/**
 * Get all news articles with pagination and filtering
 */
export const getAllNews = async (req, res) => {
  try {
    const { page = 1, limit = 10, category = '', status = 'published' } = req.query;
    const offset = (page - 1) * limit;

    const where = { status };
    if (category) where.category = category;

    const { count, rows } = await News.findAndCountAll({
      where,
      include: [{ model: User, attributes: ['id', 'name', 'email'] }],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['publishedAt', 'DESC']],
    });

    res.json({
      success: true,
      data: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Get single news article by ID
 */
export const getNewsById = async (req, res) => {
  try {
    const { id } = req.params;

    const news = await News.findByPk(id, {
      include: [{ model: User, attributes: ['id', 'name', 'email'] }],
    });

    if (!news) {
      return res.status(404).json({ success: false, message: 'News not found' });
    }

    // Increment views
    await news.update({ views: news.views + 1 });

    res.json({ success: true, data: news });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Get news by slug for SEO-friendly URLs
 */
export const getNewsBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const news = await News.findOne({
      where: { slug, status: 'published' },
      include: [{ model: User, attributes: ['id', 'name', 'email'] }],
    });

    if (!news) {
      return res.status(404).json({ success: false, message: 'News not found' });
    }

    // Increment views
    await news.update({ views: news.views + 1 });

    res.json({ success: true, data: news });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Create new news article (Admin only)
 */
export const createNews = async (req, res) => {
  try {
    const { title, excerpt, content, category, imageUrl } = req.body;
    const userId = req.user.id;

    // Generate slug from title
    const slug = title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');

    const news = await News.create({
      title,
      slug: `${slug}-${Date.now()}`,
      excerpt,
      content,
      category,
      imageUrl,
      userId,
    });

    res.status(201).json({ success: true, data: news, message: 'News created successfully' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

/**
 * Update news article
 */
export const updateNews = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, excerpt, content, category, imageUrl, status } = req.body;

    const news = await News.findByPk(id);
    if (!news) {
      return res.status(404).json({ success: false, message: 'News not found' });
    }

    // Check authorization
    if (news.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to update this news' });
    }

    await news.update({
      title,
      excerpt,
      content,
      category,
      imageUrl,
      status,
      publishedAt: status === 'published' && !news.publishedAt ? new Date() : news.publishedAt,
    });

    res.json({ success: true, data: news, message: 'News updated successfully' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

/**
 * Publish/unpublish news
 */
export const publishNews = async (req, res) => {
  try {
    const { id } = req.params;
    const { published } = req.body;

    const news = await News.findByPk(id);
    if (!news) {
      return res.status(404).json({ success: false, message: 'News not found' });
    }

    // Only admins and author can publish
    if (news.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    await news.update({
      published,
      status: published ? 'published' : 'draft',
      publishedAt: published ? new Date() : null,
    });

    res.json({ success: true, data: news });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

/**
 * Delete news article
 */
export const deleteNews = async (req, res) => {
  try {
    const { id } = req.params;

    const news = await News.findByPk(id);
    if (!news) {
      return res.status(404).json({ success: false, message: 'News not found' });
    }

    // Check authorization
    if (news.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this news' });
    }

    await news.destroy();

    res.json({ success: true, message: 'News deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Get trending news
 */
export const getTrendingNews = async (req, res) => {
  try {
    const { limit = 5 } = req.query;

    const news = await News.findAll({
      where: { status: 'published' },
      include: [{ model: User, attributes: ['id', 'name', 'email'] }],
      order: [['views', 'DESC']],
      limit: parseInt(limit),
    });

    res.json({ success: true, data: news });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
