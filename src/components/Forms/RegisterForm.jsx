import React from 'react';
import Input from '../Common/Input';
import Button from '../Common/Button';
import useForm from '../../hooks/useForm';
import { validators } from '../../utils/validators';
import '../styles/forms.css';

const RegisterForm = ({ onSubmit, error = '' }) => {
  const { formData, errors, loading, handleChange, handleBlur, handleSubmit } =
    useForm(
      { name: '', email: '', password: '', confirmPassword: '' },
      onSubmit,
      {
        name: validators.name,
        email: validators.email,
        password: validators.password,
        confirmPassword: (value) =>
          validators.confirmPassword(value, formData.password),
      }
    );

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h2>Register</h2>

      {error && <div className="form-error">{error}</div>}

      <Input
        label="Full Name"
        name="name"
        type="text"
        value={formData.name}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.name}
        placeholder="Your full name"
        required
      />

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
        placeholder="Enter your password (min 6 characters)"
        required
      />

      <Input
        label="Confirm Password"
        name="confirmPassword"
        type="password"
        value={formData.confirmPassword}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.confirmPassword}
        placeholder="Confirm your password"
        required
      />

      <Button type="primary" loading={loading} disabled={loading}>
        {loading ? 'Registering...' : 'Register'}
      </Button>
    </form>
  );
};

export default RegisterForm;


