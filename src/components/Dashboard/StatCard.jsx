import React from 'react';
import '../../pages/dashboard/styles/dashboard.css';

const StatCard = ({ title, value, icon: Icon, trend, color = 'blue' }) => {
  return (
    <div className={`stat-card stat-card-${color}`}>
      <div className="stat-header">
        <h3 className="stat-title">{title}</h3>
        {Icon && <Icon className="stat-icon" />}
      </div>
      <div className="stat-content">
        <p className="stat-value">{value}</p>
        {trend && (
          <p className={`stat-trend ${trend.direction}`}>
            {trend.direction === 'up' ? '↑' : '↓'} {trend.percentage}% {trend.label}
          </p>
        )}
      </div>
    </div>
  );
};

export default StatCard;



