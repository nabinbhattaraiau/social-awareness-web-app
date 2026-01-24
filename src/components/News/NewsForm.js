import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import newsService from '../../services/newsService';
import './NewsForm.css';

function NewsForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: 'update',
    imageUrl: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      loadNews();
    }
  }, [id]);

  const loadNews = async () => {
    try {
      const response = await newsService.getNewsById(id);
      setFormData({
        title: response.data.title,
        excerpt: response.data.excerpt,
        content: response.data.content,
        category: response.data.category,
        imageUrl: response.data.imageUrl || '',
      });
    } catch (err) {
      setError('Failed to load news');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (id) {
        await newsService.updateNews(id, formData);
        navigate(`/news/${id}`);
      } else {
        await newsService.createNews(formData);
        navigate('/news');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="news-form-container">
      <h1>{id ? 'Edit News' : 'Create News Article'}</h1>
      
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="Enter news title"
          />
        </div>

        <div className="form-group">
          <label>Excerpt *</label>
          <textarea
            name="excerpt"
            value={formData.excerpt}
            onChange={handleChange}
            required
            rows="3"
            placeholder="Brief summary of the news"
          />
        </div>

        <div className="form-group">
          <label>Content *</label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            required
            rows="10"
            placeholder="Full news article content"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="update">Update</option>
              <option value="tip">Tip</option>
              <option value="interview">Interview</option>
              <option value="story">Story</option>
              <option value="announcement">Announcement</option>
            </select>
          </div>

          <div className="form-group">
            <label>Image URL</label>
            <input
              type="url"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              placeholder="Image URL"
            />
          </div>
        </div>

        <button type="submit" disabled={loading} className="btn-submit">
          {loading ? 'Saving...' : (id ? 'Update' : 'Create') + ' Article'}
        </button>
      </form>
    </div>
  );
}

export default NewsForm;
