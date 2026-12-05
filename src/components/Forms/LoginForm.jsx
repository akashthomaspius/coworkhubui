import React from 'react';
import Input from '../Common/Input';
import Button from '../Common/Button';
import useForm from '../../hooks/useForm';
import { validators } from '../../utils/validators';
import '../styles/forms.css';

const LoginForm = ({ onSubmit, error = '' }) => {
  const { formData, errors, loading, handleChange, handleBlur, handleSubmit } =
    useForm(
      { email: '', password: '' },
      onSubmit,
      {
        email: validators.email,
        password: validators.password,
      }
    );

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h2>Login</h2>

      {error && <div className="form-error">{error}</div>}

      <Input
        label="Email Address"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.email}
        placeholder="your@email.com"
        required
      />

      <Input
        label="Password"
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.password}
        placeholder="Enter your password"
        required
      />

      <Button type="primary" loading={loading} disabled={loading}>
        {loading ? 'Logging in...' : 'Login'}
      </Button>
    </form>
  );
};

export default LoginForm;


