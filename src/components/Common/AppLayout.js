import React from 'react';
import NavBar from './NavBar';

function AppLayout({ children }) {
  return (
    <div className="app-shell">
      <NavBar />
      <main className="app-content" style={{ padding: '1.5rem' }}>
        {children}
      </main>
    </div>
  );
}

export default AppLayout;
