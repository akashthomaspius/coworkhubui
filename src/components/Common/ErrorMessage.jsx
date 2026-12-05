import React from 'react';
import '../styles/components.css';

const ErrorMessage = ({ message, onClose = null }) => {
  if (!message) return null;

  return (
    <div className="alert alert-error">
      <div className="alert-content">
        <span>⚠️ {message}</span>
      </div>
      {onClose && (
        <button className="alert-close" onClick={onClose}>
          ✕
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;

