import React from 'react';
import Button from '../Common/Button';

const NotificationsTable = ({ notifications, onMarkAsRead }) => {
  const getTypeBadgeColor = (type) => {
    const colors = {
      'booking': '#1976d2',
      'client': '#388e3c',
      'expense': '#f57c00',
      'system': '#757575',
      'alert': '#d32f2f'
    };
    return colors[type] || '#757575';
  };

  const getTypeLabel = (type) => {
    const labels = {
      'booking': 'Booking',
      'client': 'Client',
      'expense': 'Expense',
      'system': 'System',
      'alert': 'Alert'
    };
    return labels[type] || type;
  };

  const formatDate = (date) => {
    const now = new Date();
    const notifDate = new Date(date);
    const diffMs = now - notifDate;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return notifDate.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="notifications-table-container">
      <div className="notifications-list">
        {notifications.map((notification) => (
          <div 
            key={notification.id}
            className={`notification-item ${notification.read ? 'read' : 'unread'}`}
          >
            <div className="notification-content">
              <div className="notification-header">
                <span 
                  className="notification-type"
                  style={{ backgroundColor: getTypeBadgeColor(notification.type) }}
                >
                  {getTypeLabel(notification.type)}
                </span>
                <span className="notification-time">
                  {formatDate(notification.createdAt)}
                </span>
              </div>
              
              <p className="notification-message">
                {notification.message}
              </p>
            </div>

            <div className="notification-actions">
              {!notification.read && (
                <Button 
                  onClick={() => onMarkAsRead(notification.id)}
                  className="btn-small btn-info"
                >
                  Mark as Read
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationsTable;
