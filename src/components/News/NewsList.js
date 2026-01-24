import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import newsService from '../../services/newsService';
import './NewsList.css';

function NewsList() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});

  useEffect(() => {
    loadNews();
  }, [category, page]);

  const loadNews = async () => {
    try {
      setLoading(true);
      const response = await newsService.getAllNews(page, 10, category);
      setNews(response.data);
      setPagination(response.pagination);
    } catch (err) {
      setError('Failed to load news');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading news...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="news-list-container">
      <div className="news-header">
        <h1>News & Updates</h1>
        <Link to="/news/create" className="btn btn-primary">
          Write Article
        </Link>
      </div>

      <div className="category-filter">
        <select value={category} onChange={(e) => {
          setCategory(e.target.value);
          setPage(1);
        }}>
          <option value="">All Categories</option>
          <option value="update">Updates</option>
          <option value="tip">Tips</option>
          <option value="interview">Interviews</option>
          <option value="story">Stories</option>
          <option value="announcement">Announcements</option>
        </select>
      </div>

      <div className="news-grid">
        {news.length > 0 ? (
          news.map(article => (
            <div key={article.id} className="news-card">
              {article.imageUrl && (
                <img src={article.imageUrl} alt={article.title} className="news-image" />
              )}
              <div className="news-content">
                <span className="category-badge">{article.category}</span>
                <Link to={`/news/${article.id}`}>
                  <h2>{article.title}</h2>
                </Link>
                <p className="excerpt">{article.excerpt}</p>
                <div className="news-meta">
                  <span className="author">{article.User.name}</span>
                  <span className="date">
                    {new Date(article.publishedAt).toLocaleDateString()}
                  </span>
                  <span className="views">{article.views} views</span>
                </div>
                <Link to={`/news/${article.id}`} className="read-more">
                  Read More →
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p className="no-news">No news articles found</p>
        )}
      </div>

      {pagination.pages > 1 && (
        <div className="pagination">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            Previous
          </button>
          <span>Page {page} of {pagination.pages}</span>
          <button
            onClick={() => setPage(p => Math.min(pagination.pages, p + 1))}
            disabled={page === pagination.pages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default NewsList;
