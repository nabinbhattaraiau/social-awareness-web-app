import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoginForm from '../components/Auth/LoginForm';

function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoading, error } = useAuth();
  const [apiError, setApiError] = useState(null);

  const handleLogin = async (credentials) => {
    setApiError(null);
    const success = await login(credentials.email, credentials.password);
    if (success) navigate('/home');
    else setApiError('Invalid email or password');
  };

  return (
    <div className="page-container">
      <LoginForm onSubmit={handleLogin} isLoading={isLoading} error={apiError || error} />
    </div>
  );
}

export default LoginPage;
