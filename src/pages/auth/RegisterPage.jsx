import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import RegisterForm from '../../components/Forms/RegisterForm';
import '../styles/auth.css';

const RegisterPage = () => {
  const { register, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    const result = await register(formData.name, formData.email, formData.password);
    if (result.success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <RegisterForm onSubmit={handleSubmit} error={error} />
        <div className="form-link">
          Already have an account? <Link to="/login">Login here</Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;


