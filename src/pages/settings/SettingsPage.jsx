import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import MainLayout from '../../components/Layout/MainLayout';
import Input from '../../components/Common/Input';
import Button from '../../components/Common/Button';
import Loading from '../../components/Common/Loading';
import ErrorMessage from '../../components/Common/ErrorMessage';
import '../styles/settings.css';

const SettingsPage = () => {
  const { user, logout } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [activeTab, setActiveTab] = useState('profile');

  // Profile form
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || ''
  });
  const [profileErrors, setProfileErrors] = useState({});

  // Password form
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordErrors, setPasswordErrors] = useState({});

  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.name || '',
        email: user.email || ''
      });
    }
  }, [user]);

  // Profile form handlers
  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
    if (profileErrors[name]) {
      setProfileErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateProfileForm = () => {
    const errors = {};
    if (!profileData.name.trim()) {
      errors.name = 'Name is required';
    }
    if (!profileData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profileData.email)) {
      errors.email = 'Invalid email format';
    }
    return errors;
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    const errors = validateProfileForm();
    if (Object.keys(errors).length > 0) {
      setProfileErrors(errors);
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch('http://localhost:5000/api/auth/users/' + user.id, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: profileData.name,
          email: profileData.email
        })
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || 'Failed to update profile');
      }
      setSuccess('Profile updated successfully');
    } catch (err) {
      setError(err.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  // Password form handlers
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
    if (passwordErrors[name]) {
      setPasswordErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validatePasswordForm = () => {
    const errors = {};
    if (!passwordData.currentPassword) {
      errors.currentPassword = 'Current password is required';
    }
    if (!passwordData.newPassword) {
      errors.newPassword = 'New password is required';
    } else if (passwordData.newPassword.length < 8) {
      errors.newPassword = 'Password must be at least 8 characters';
    }
    if (!passwordData.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password';
    } else if (passwordData.newPassword !== passwordData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    return errors;
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    const errors = validatePasswordForm();
    if (Object.keys(errors).length > 0) {
      setPasswordErrors(errors);
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch('http://localhost:5000/api/auth/change-password', {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword
        })
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || 'Failed to change password');
      }
      
      setSuccess('Password changed successfully. Please log in again.');
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      
      setTimeout(() => {
        logout();
      }, 2000);
    } catch (err) {
      setError(err.message || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <MainLayout><Loading /></MainLayout>;
  }

  return (
    <MainLayout>
      <div className="settings-page">
        <div className="page-header">
          <h1>Settings</h1>
        </div>

        <div className="settings-container">
          <div className="settings-tabs">
            <button
              className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('profile');
                setError(null);
                setSuccess(null);
              }}
            >
              Profile
            </button>
            <button
              className={`tab-btn ${activeTab === 'password' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('password');
                setError(null);
                setSuccess(null);
              }}
            >
              Change Password
            </button>
          </div>

          {error && <ErrorMessage message={error} />}
          {success && <div className="success-message">{success}</div>}

          {activeTab === 'profile' && (
            <div className="settings-form-container">
              <form onSubmit={handleUpdateProfile} className="settings-form">
                <div className="form-section">
                  <h3>Profile Information</h3>
                  
                  <div className="form-group">
                    <label>Full Name *</label>
                    <Input
                      type="text"
                      name="name"
                      value={profileData.name}
                      onChange={handleProfileChange}
                      placeholder="Your full name"
                      error={profileErrors.name}
                    />
                    {profileErrors.name && <span className="field-error">{profileErrors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label>Email *</label>
                    <Input
                      type="email"
                      name="email"
                      value={profileData.email}
                      onChange={handleProfileChange}
                      placeholder="your@email.com"
                      error={profileErrors.email}
                    />
                    {profileErrors.email && <span className="field-error">{profileErrors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label>Role</label>
                    <Input
                      type="text"
                      value={user.role.replace(/_/g, ' ').toUpperCase()}
                      disabled
                      placeholder="Your role"
                    />
                  </div>

                  <div className="form-group">
                    <label>Member Since</label>
                    <Input
                      type="text"
                      value={new Date(user.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                      disabled
                      placeholder="Join date"
                    />
                  </div>

                  <div className="form-actions">
                    <Button
                      type="submit"
                      disabled={loading}
                      className="btn-primary"
                    >
                      {loading ? 'Saving...' : 'Update Profile'}
                    </Button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'password' && (
            <div className="settings-form-container">
              <form onSubmit={handleChangePassword} className="settings-form">
                <div className="form-section">
                  <h3>Change Password</h3>
                  <p className="form-hint">Enter your current password and choose a new one</p>
                  
                  <div className="form-group">
                    <label>Current Password *</label>
                    <Input
                      type="password"
                      name="currentPassword"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                      placeholder="Enter your current password"
                      error={passwordErrors.currentPassword}
                    />
                    {passwordErrors.currentPassword && <span className="field-error">{passwordErrors.currentPassword}</span>}
                  </div>

                  <div className="form-group">
                    <label>New Password *</label>
                    <Input
                      type="password"
                      name="newPassword"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                      placeholder="At least 8 characters"
                      error={passwordErrors.newPassword}
                    />
                    {passwordErrors.newPassword && <span className="field-error">{passwordErrors.newPassword}</span>}
                  </div>

                  <div className="form-group">
                    <label>Confirm New Password *</label>
                    <Input
                      type="password"
                      name="confirmPassword"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                      placeholder="Confirm your new password"
                      error={passwordErrors.confirmPassword}
                    />
                    {passwordErrors.confirmPassword && <span className="field-error">{passwordErrors.confirmPassword}</span>}
                  </div>

                  <div className="form-actions">
                    <Button
                      type="submit"
                      disabled={loading}
                      className="btn-primary"
                    >
                      {loading ? 'Changing...' : 'Change Password'}
                    </Button>
                  </div>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default SettingsPage;
