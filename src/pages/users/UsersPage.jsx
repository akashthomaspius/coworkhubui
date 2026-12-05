import React, { useState, useEffect } from 'react';
import { usersService } from '../../services/usersService';
import UsersTable from '../../components/Users/UsersTable';
import UserForm from '../../components/Users/UserForm';
import MainLayout from '../../components/Layout/MainLayout';
import Loading from '../../components/Common/Loading';
import ErrorMessage from '../../components/Common/ErrorMessage';
import Button from '../../components/Common/Button';
import ConfirmDialog from '../../components/Common/ConfirmDialog';
import '../styles/users.css';

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await usersService.getAllUsers();
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Failed to fetch users');
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (formData) => {
    try {
      setError(null);
      await usersService.createUser(formData);
      await fetchUsers();
      setIsFormOpen(false);
    } catch (err) {
      setError(err.message || 'Failed to create user');
    }
  };

  const handleUpdate = async (formData) => {
    try {
      setError(null);
      await usersService.updateUser(selectedUser.id, formData);
      await fetchUsers();
      setIsFormOpen(false);
      setSelectedUser(null);
    } catch (err) {
      setError(err.message || 'Failed to update user');
    }
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setIsFormOpen(true);
  };

  const handleDeleteClick = (user) => {
    setUserToDelete(user);
    setShowConfirm(true);
  };

  const handleConfirmDelete = async () => {
    try {
      setError(null);
      await usersService.deleteUser(userToDelete.id);
      await fetchUsers();
      setShowConfirm(false);
      setUserToDelete(null);
    } catch (err) {
      setError(err.message || 'Failed to delete user');
      setShowConfirm(false);
    }
  };

  const handleCancel = () => {
    setIsFormOpen(false);
    setSelectedUser(null);
  };

  return (
    <MainLayout>
      <div className="users-page">
        <div className="page-header">
          <h1>Users Management</h1>
          <Button 
            onClick={() => {
              setSelectedUser(null);
              setIsFormOpen(true);
            }}
            className="btn-primary"
          >
            + New User
          </Button>
        </div>

        {error && <ErrorMessage message={error} />}

        {loading ? (
          <Loading />
        ) : (
          <>
            {users.length > 0 ? (
              <UsersTable 
                users={users} 
                onEdit={handleEdit}
                onDelete={handleDeleteClick}
              />
            ) : (
              <div className="no-data">
                <p>No users found. Create your first user!</p>
              </div>
            )}
          </>
        )}

        {isFormOpen && (
          <UserForm 
            user={selectedUser}
            onSubmit={selectedUser ? handleUpdate : handleCreate}
            onCancel={handleCancel}
          />
        )}

        {showConfirm && (
          <ConfirmDialog
            title="Delete User"
            message={`Are you sure you want to delete user "${userToDelete?.name}"? This action cannot be undone.`}
            onConfirm={handleConfirmDelete}
            onCancel={() => {
              setShowConfirm(false);
              setUserToDelete(null);
            }}
            confirmText="Delete"
            cancelText="Cancel"
            isDangerous={true}
          />
        )}
      </div>
    </MainLayout>
  );
};

export default UsersPage;
