const API_BASE_URL = 'http://localhost:5000/api';

export const notificationsService = {
  // Get all notifications
  getAllNotifications: async (center = null, read = null) => {
    try {
      let url = `${API_BASE_URL}/notifications`;
      const params = new URLSearchParams();
      if (center) params.append('center', center);
      if (read !== null) params.append('read', read);
      if (params.toString()) url += '?' + params.toString();

      const response = await fetch(url, {
        method: 'GET',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' }
      });
      const result = await response.json();
      console.log('Get all notifications:', result.data);
      return { notifications: result.data || [], unreadCount: result.unreadCount || 0 };
    } catch (err) {
      console.error('Error fetching notifications:', err);
      throw err;
    }
  },

  // Get unread notifications
  getUnreadNotifications: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/notifications?read=false`, {
        method: 'GET',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' }
      });
      const result = await response.json();
      return { notifications: result.data || [], unreadCount: result.unreadCount || 0 };
    } catch (err) {
      console.error('Error fetching unread notifications:', err);
      throw err;
    }
  },

  // Mark notification as read
  markAsRead: async (notificationId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/notifications/${notificationId}/read`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' }
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || 'Failed to mark as read');
      }
      console.log('Marked notification as read:', notificationId);
      return result.data;
    } catch (err) {
      console.error('Error marking notification as read:', err);
      throw err;
    }
  },

  // Mark all notifications as read
  markAllAsRead: async (center = null) => {
    try {
      const response = await fetch(`${API_BASE_URL}/notifications/read-all`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(center ? { center } : {})
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || 'Failed to mark all as read');
      }
      console.log('Marked all notifications as read');
      return result;
    } catch (err) {
      console.error('Error marking all notifications as read:', err);
      throw err;
    }
  },

  // Create notification (for admin use)
  createNotification: async (notificationData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/notifications`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(notificationData)
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || 'Failed to create notification');
      }
      console.log('Created notification:', result.data);
      return result.data;
    } catch (err) {
      console.error('Error creating notification:', err);
      throw err;
    }
  }
};
