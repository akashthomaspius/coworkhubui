import React, { useState, useEffect } from 'react';
import { notificationsService } from '../../services/notificationsService';
import NotificationsTable from '../../components/Notifications/NotificationsTable';
import MainLayout from '../../components/Layout/MainLayout';
import Loading from '../../components/Common/Loading';
import ErrorMessage from '../../components/Common/ErrorMessage';
import Button from '../../components/Common/Button';
import '../styles/notifications.css';

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchNotifications();
    // Poll for new notifications every 10 seconds
    const interval = setInterval(fetchNotifications, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchNotifications = async () => {
    try {
      setError(null);
      let read = null;
      if (filter === 'unread') {
        read = false;
      } else if (filter === 'read') {
        read = true;
      }
      
      const data = await notificationsService.getAllNotifications(null, read);
      setNotifications(Array.isArray(data.notifications) ? data.notifications : []);
      setUnreadCount(data.unreadCount || 0);
    } catch (err) {
      setError(err.message || 'Failed to fetch notifications');
      setNotifications([]);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (notificationId) => {
    try {
      setError(null);
      await notificationsService.markAsRead(notificationId);
      await fetchNotifications();
    } catch (err) {
      setError(err.message || 'Failed to mark as read');
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      setError(null);
      await notificationsService.markAllAsRead();
      await fetchNotifications();
    } catch (err) {
      setError(err.message || 'Failed to mark all as read');
    }
  };

  return (
    <MainLayout>
      <div className="notifications-page">
        <div className="page-header">
          <div className="header-content">
            <h1>Notifications</h1>
            {unreadCount > 0 && (
              <span className="unread-badge">{unreadCount} Unread</span>
            )}
          </div>
          
          <div className="header-actions">
            {unreadCount > 0 && (
              <Button 
                onClick={handleMarkAllAsRead}
                className="btn-secondary"
              >
                Mark All as Read
              </Button>
            )}
          </div>
        </div>

        {error && <ErrorMessage message={error} />}

        <div className="notifications-filters">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => {
              setFilter('all');
              setLoading(true);
            }}
          >
            All
          </button>
          <button
            className={`filter-btn ${filter === 'unread' ? 'active' : ''}`}
            onClick={() => {
              setFilter('unread');
              setLoading(true);
            }}
          >
            Unread
          </button>
          <button
            className={`filter-btn ${filter === 'read' ? 'active' : ''}`}
            onClick={() => {
              setFilter('read');
              setLoading(true);
            }}
          >
            Read
          </button>
        </div>

        {loading ? (
          <Loading />
        ) : (
          <>
            {notifications.length > 0 ? (
              <NotificationsTable 
                notifications={notifications}
                onMarkAsRead={handleMarkAsRead}
              />
            ) : (
              <div className="no-data">
                <p>
                  {filter === 'unread' 
                    ? 'No unread notifications' 
                    : filter === 'read'
                    ? 'No read notifications'
                    : 'No notifications yet'}
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </MainLayout>
  );
};

export default NotificationsPage;
