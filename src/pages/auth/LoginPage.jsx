import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import LoginForm from '../../components/Forms/LoginForm';
import '../styles/auth.css';

const LoginPage = () => {
  const { login, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    const result = await login(formData.email, formData.password);
    if (result.success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <LoginForm onSubmit={handleSubmit} error={error} />
        <div className="form-link">
          Don't have an account? <Link to="/register">Register here</Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

