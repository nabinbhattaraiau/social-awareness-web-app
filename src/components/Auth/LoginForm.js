import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/LoginForm.css';

function LoginForm({ onSubmit, isLoading = false, error = null }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [validationErrors, setValidationErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'email') setEmail(value);
    else if (name === 'password') setPassword(value);
    setValidationErrors({});
  };

  const validateForm = () => {
    const errors = {};
    if (!email.trim()) errors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Please enter a valid email address';
    if (!password) errors.password = 'Password is required';
    else if (password.length < 6) errors.password = 'Password must be at least 6 characters';
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    onSubmit({ email, password });
  };

  return (
    <div className="login-form-container">
      <img src="/logo.svg" alt="Social Awareness" className="app-logo" />
      <h3>Welcome Back</h3>

      {error && (
        <div className="error-message">{error}</div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={handleChange}
            disabled={isLoading}
            placeholder="your@email.com"
          />
          {validationErrors.email && <span className="field-error">{validationErrors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={password}
            onChange={handleChange}
            disabled={isLoading}
            placeholder="Enter your password"
          />
          {validationErrors.password && <span className="field-error">{validationErrors.password}</span>}
        </div>

        <button type="submit" disabled={isLoading} className="submit-button">
          {isLoading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      <div className="auth-divider">
        <span>New here?</span>
      </div>

      <button type="button" onClick={() => navigate('/register')} className="register-button">
        Create Account
      </button>
    </div>
  );
}

export default LoginForm;
