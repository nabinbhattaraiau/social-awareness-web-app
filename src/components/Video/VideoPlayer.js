import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import videoService from '../../services/videoService';
import './VideoPlayer.css';

function VideoPlayer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadVideo();
  }, [id]);

  const loadVideo = async () => {
    try {
      setLoading(true);
      const response = await videoService.getVideoById(id);
      setVideo(response.data);
    } catch (err) {
      setError('Failed to load video');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this video?')) {
      try {
        await videoService.deleteVideo(id);
        navigate('/videos');
      } catch (err) {
        setError('Failed to delete video');
      }
    }
  };

  const canEdit = user && (user.id === video?.userId || user.role === 'admin');

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!video) return <div className="alert alert-info">Video not found</div>;

  return (
    <div className="video-player-container">
      <div className="video-player">
        <iframe
          width="100%"
          height="600"
          src={`https://www.youtube.com/embed/${extractYoutubeId(video.videoUrl)}`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>

      <div className="video-info-section">
        <h1>{video.title}</h1>

        <div className="video-stats">
          <span className="category-badge">{video.category}</span>
          <span className="uploader">{video.User.name}</span>
          <span className="views">{video.views} views</span>
          <span className="date">
            {new Date(video.publishedAt).toLocaleDateString()}
          </span>
        </div>

        <p className="description">{video.description}</p>

        {canEdit && (
          <div className="video-actions">
            <button onClick={() => navigate(`/videos/${id}/edit`)} className="btn btn-secondary">
              Edit
            </button>
            <button onClick={handleDelete} className="btn btn-danger">
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function extractYoutubeId(url) {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/);
  return match ? match[1] : url;
}

export default VideoPlayer;
