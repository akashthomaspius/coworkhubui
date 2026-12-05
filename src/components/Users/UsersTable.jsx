import React from 'react';
import Button from '../Common/Button';

const UsersTable = ({ users, onEdit, onDelete }) => {
  const getRoleBadgeColor = (role) => {
    const colors = {
      'super_admin': '#d32f2f',
      'admin': '#f57c00',
      'manager': '#388e3c',
      'staff': '#1976d2'
    };
    return colors[role] || '#757575';
  };

  const getRoleLabel = (role) => {
    const labels = {
      'super_admin': 'Super Admin',
      'admin': 'Admin',
      'manager': 'Manager',
      'staff': 'Staff'
    };
    return labels[role] || role;
  };

  const formatDate = (date) => {
    if (!date) return 'Never';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="users-table-container">
      <table className="users-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Last Login</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td className="user-name">
                <strong>{user.name}</strong>
              </td>
              <td>{user.email}</td>
              <td>
                <span 
                  className="role-badge"
                  style={{ backgroundColor: getRoleBadgeColor(user.role) }}
                >
                  {getRoleLabel(user.role)}
                </span>
              </td>
              <td>
                <span className={`status-badge ${user.isActive ? 'active' : 'inactive'}`}>
                  {user.isActive ? 'Active' : 'Inactive'}
                </span>
              </td>
              <td>{formatDate(user.lastLogin)}</td>
              <td>{formatDate(user.createdAt)}</td>
              <td className="actions">
                <Button 
                  onClick={() => onEdit(user)}
                  className="btn-small btn-info"
                >
                  Edit
                </Button>
                <Button 
                  onClick={() => onDelete(user)}
                  className="btn-small btn-danger"
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersTable;
