import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import newsService from '../../services/newsService';
import './NewsDetail.css';

function NewsDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    loadNews();
  }, [id]);

  const loadNews = async () => {
    try {
      setLoading(true);
      const response = await newsService.getNewsById(id);
      setNews(response.data);
    } catch (err) {
      setError('Failed to load news');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this article?')) {
      try {
        await newsService.deleteNews(id);
        navigate('/news');
      } catch (err) {
        setError('Failed to delete article');
      }
    }
  };

  const canEdit = user && (user.id === news?.userId || user.role === 'admin');

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!news) return <div className="alert alert-info">News not found</div>;

  return (
    <div className="news-detail-container">
      {canEdit && (
        <div className="edit-actions">
          <Link to={`/news/${id}/edit`} className="btn btn-secondary">
            Edit
          </Link>
          <button onClick={handleDelete} className="btn btn-danger">
            Delete
          </button>
        </div>
      )}

      {news.imageUrl && (
        <img src={news.imageUrl} alt={news.title} className="featured-image" />
      )}

      <article className="news-article">
        <header>
          <h1>{news.title}</h1>
          <div className="article-meta">
            <span className="category-badge">{news.category}</span>
            <span className="author">By {news.User.name}</span>
            <span className="date">
              {new Date(news.publishedAt).toLocaleDateString()}
            </span>
            <span className="views">{news.views} views</span>
          </div>
        </header>

        <p className="excerpt">{news.excerpt}</p>

        <div className="article-content">
          {news.content.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>

      <Link to="/news" className="back-link">
        ← Back to News
      </Link>
    </div>
  );
}

export default NewsDetail;
