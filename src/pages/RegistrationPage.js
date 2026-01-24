import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import RegistrationForm from '../components/Auth/RegistrationForm';

function RegistrationPage() {
  const navigate = useNavigate();
  const { register, isLoading, error } = useAuth();
  const [apiError, setApiError] = useState(null);

  const handleRegister = async (credentials) => {
    setApiError(null);
    const success = await register(credentials.name, credentials.email, credentials.password);
    if (success) navigate('/home');
  };

  return (
    <div className="page-container">
      <RegistrationForm onSubmit={handleRegister} isLoading={isLoading} error={apiError || error} />
    </div>
  );
}

export default RegistrationPage;
