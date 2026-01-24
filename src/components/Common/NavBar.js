import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function NavBar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const profilePath = user ? `/profile/${user.id}` : '/profile';

  return (
    <header className="app-nav">
      <div className="app-nav__brand" onClick={() => navigate('/feed')} aria-label="Social Awareness Home">
        <span className="app-nav__logo">Social Awareness</span>
      </div>

      <nav className="app-nav__links" aria-label="Primary navigation">
        <NavLink className="app-nav__link" to="/feed" end>
          Feed
        </NavLink>
        <NavLink className="app-nav__link" to="/home" end>
          Home
        </NavLink>
        <NavLink className="app-nav__link" to="/businesses" end>
          Businesses
        </NavLink>
        <NavLink className="app-nav__link" to="/news" end>
          News
        </NavLink>
        <NavLink className="app-nav__link" to="/videos" end>
          Videos
        </NavLink>
        {user && (
          <NavLink className="app-nav__link" to={profilePath} end>
            Profile
          </NavLink>
        )}
        {user?.role === 'admin' && (
          <NavLink className="app-nav__link" to="/admin" end>
            ⚙️ Admin
          </NavLink>
        )}
      </nav>

      <div className="app-nav__actions">
        {isAuthenticated ? (
          <>
            <button
              className="app-nav__action"
              type="button"
              onClick={() => navigate('/campaign/create')}
              aria-label="Create campaign"
            >
              ➕ Create Campaign
            </button>
            <button
              className="app-nav__action"
              type="button"
              onClick={() => navigate('/business/create')}
              aria-label="Promote business"
            >
              🏪 Promote Business
            </button>
            <button className="app-nav__action" type="button" onClick={handleLogout} aria-label="Logout">
              🚪 Logout
            </button>
          </>
        ) : (
          <button className="app-nav__action" type="button" onClick={() => navigate('/login')} aria-label="Login">
            Login
          </button>
        )}
      </div>
    </header>
  );
}

export default NavBar;
