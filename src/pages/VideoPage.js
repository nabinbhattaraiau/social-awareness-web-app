/**
 * VideoPage - Displays the video gallery
 * 
 * This page component renders the VideoGallery component which displays
 * all published videos with filtering and pagination.
 */
import React, { useState } from 'react';
import VideoGallery from '../components/Video/VideoGallery';
import VideoFeed from '../components/Video/VideoFeed';
import '../styles/VideoPage.css';

function VideoPage() {
  const [mode, setMode] = useState('feed');

  return (
    <div className="video-page">
      <div className="video-page-switcher">
        <button
          type="button"
          className={`switch-btn ${mode === 'feed' ? 'active' : ''}`}
          onClick={() => setMode('feed')}
        >
          TikTok Feed
        </button>
        <button
          type="button"
          className={`switch-btn ${mode === 'gallery' ? 'active' : ''}`}
          onClick={() => setMode('gallery')}
        >
          Grid Library
        </button>
      </div>

      {mode === 'feed' ? <VideoFeed /> : <VideoGallery />}
    </div>
  );
}

export default VideoPage;
