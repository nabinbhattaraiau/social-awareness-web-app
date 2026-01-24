import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import videoService from '../../services/videoService';
import './VideoForm.css';

function VideoForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    videoUrl: '',
    thumbnail: '',
    category: 'tutorial',
    duration: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      loadVideo();
    }
  }, [id]);

  const loadVideo = async () => {
    try {
      const response = await videoService.getVideoById(id);
      setFormData({
        title: response.data.title,
        description: response.data.description,
        videoUrl: response.data.videoUrl,
        thumbnail: response.data.thumbnail || '',
        category: response.data.category,
        duration: response.data.duration || '',
      });
    } catch (err) {
      setError('Failed to load video');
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
      const submitData = {
        ...formData,
        duration: parseInt(formData.duration) || null,
      };

      if (id) {
        await videoService.updateVideo(id, submitData);
        navigate(`/videos/${id}`);
      } else {
        await videoService.createVideo(submitData);
        navigate('/videos');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="video-form-container">
      <h1>{id ? 'Edit Video' : 'Upload Video'}</h1>
      
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Video Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="Enter video title"
          />
        </div>

        <div className="form-group">
          <label>Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows="5"
            placeholder="Describe your video"
          />
        </div>

        <div className="form-group">
          <label>YouTube/Video URL *</label>
          <input
            type="url"
            name="videoUrl"
            value={formData.videoUrl}
            onChange={handleChange}
            required
            placeholder="https://youtube.com/watch?v=... or https://youtu.be/..."
          />
        </div>

        <div className="form-group">
          <label>Thumbnail URL</label>
          <input
            type="url"
            name="thumbnail"
            value={formData.thumbnail}
            onChange={handleChange}
            placeholder="Image URL for thumbnail"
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
              <option value="tutorial">Tutorial</option>
              <option value="interview">Interview</option>
              <option value="documentary">Documentary</option>
              <option value="announcement">Announcement</option>
              <option value="testimonial">Testimonial</option>
            </select>
          </div>

          <div className="form-group">
            <label>Duration (seconds)</label>
            <input
              type="number"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="Video duration in seconds"
            />
          </div>
        </div>

        <button type="submit" disabled={loading} className="btn-submit">
          {loading ? 'Saving...' : (id ? 'Update' : 'Upload') + ' Video'}
        </button>
      </form>
    </div>
  );
}

export default VideoForm;
