/**
 * LoginForm - Controlled component for user authentication
 * 
 * This component demonstrates React best practices:
 * - Controlled inputs: form values are stored in component state
 * - Client-side validation: validates email format and password length
 * - Accessible form design: proper labels and error messaging
 * - Loading states: disables inputs during submission
 * 
 * @param {Object} props - Component props
 * @param {Function} props.onSubmit - Callback function when form is submitted with {email, password}
 * @param {boolean} props.isLoading - Whether the login request is in progress
 * @param {string|null} props.error - Server error message to display
 */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/LoginForm.css';

function LoginForm({ onSubmit, isLoading = false, error = null }) {
  const navigate = useNavigate();
  
  // Form state - controlled inputs pattern
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [validationErrors, setValidationErrors] = useState({});

  /**
   * handleChange - Updates form state when user types in input fields
   * Clears validation errors on input change for better UX
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'email') setEmail(value);
    else if (name === 'password') setPassword(value);
    
    // Clear validation errors when user starts typing
    setValidationErrors({});
  };

  /**
   * validateForm - Client-side form validation
   * Checks for required fields and proper email format
   * 
   * @returns {boolean} True if form is valid, false otherwise
   */
  const validateForm = () => {
    const errors = {};
    
    // Email validation
    if (!email.trim()) errors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Please enter a valid email address';
    
    // Password validation
    if (!password) errors.password = 'Password is required';
    else if (password.length < 6) errors.password = 'Password must be at least 6 characters';
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  /**
   * handleSubmit - Processes form submission
   * Prevents default form behavior, validates, then calls parent's onSubmit
   */
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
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
