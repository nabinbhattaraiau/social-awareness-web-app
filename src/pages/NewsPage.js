/**
 * NewsPage - Displays the news feed with articles
 * 
 * This page component renders the NewsList component which displays
 * all published news articles with filtering and pagination.
 */
import React from 'react';
import NewsList from '../components/News/NewsList';

function NewsPage() {
  return <NewsList />;
}

export default NewsPage;
