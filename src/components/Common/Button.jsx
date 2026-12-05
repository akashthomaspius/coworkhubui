import React from 'react';
import '../styles/components.css';

const Button = ({
  type = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  loading = false,
  children,
  className = '',
  ...props
}) => {
  const buttonClass = `btn btn-${type} btn-${size} ${className}`.trim();

  return (
    <button
      className={buttonClass}
      onClick={onClick}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? '...' : children}
    </button>
  );
};

export default Button;
