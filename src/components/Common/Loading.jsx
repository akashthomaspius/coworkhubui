import React from 'react';
import '../styles/components.css';

const Loading = ({ message = 'Loading...', fullscreen = false }) => {
  if (fullscreen) {
    return (
      <div className="loading-fullscreen">
        <div className="spinner"></div>
        <p>{message}</p>
      </div>
    );
  }

  return (
    <div className="loading-inline">
      <div className="spinner-sm"></div>
      <span>{message}</span>
    </div>
  );
};

export default Loading;

