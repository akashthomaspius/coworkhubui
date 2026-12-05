export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  MANAGER: 'manager',
  STAFF: 'staff',
};

export const ROLE_LABELS = {
  super_admin: 'Super Admin',
  admin: 'Admin',
  manager: 'Manager',
  staff: 'Staff',
};

export const CLIENT_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
};

export const SEAT_STATUS = {
  AVAILABLE: 'available',
  OCCUPIED: 'occupied',
  MAINTENANCE: 'maintenance',
};

export const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

export const EXPENSE_CATEGORIES = {
  UTILITIES: 'utilities',
  MAINTENANCE: 'maintenance',
  SUPPLIES: 'supplies',
  STAFFING: 'staffing',
  MARKETING: 'marketing',
  OTHER: 'other',
};

export const NOTIFICATION_TYPES = {
  BOOKING: 'booking',
  PAYMENT: 'payment',
  ALERT: 'alert',
  UPDATE: 'update',
};

export const API_ENDPOINTS = {
  AUTH: '/auth',
  CENTERS: '/centers',
  CLIENTS: '/clients',
  SEATS: '/seats',
  BOOKINGS: '/bookings',
  EXPENSES: '/expenses',
  NOTIFICATIONS: '/notifications',
  DASHBOARD: '/dashboard',
};

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 50,
  PAGE_OPTIONS: [10, 25, 50, 100],
};
