import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import DashboardPage from './pages/dashboard/DashboardPage';
import CentersPage from './pages/centers/CentersPage';
import ClientsPage from './pages/clients/ClientsPage';
import BookingsPage from './pages/bookings/BookingsPage';
import SeatsPage from './pages/seats/SeatsPage';
import ExpensesPage from './pages/expenses/ExpensesPage';
import UsersPage from './pages/users/UsersPage';
import SettingsPage from './pages/settings/SettingsPage';
import NotificationsPage from './pages/notifications/NotificationsPage';
import ReportsPage from './pages/reports/ReportsPage';
import CalendarPage from './pages/calendar/CalendarPage';
import FloorPlanPage from './pages/floorplan/FloorPlanPage';
import './styles/index.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <DashboardPage />
              </PrivateRoute>
            }
          />
          
          <Route
            path="/centers"
            element={
              <PrivateRoute requiredRoles={['super_admin', 'admin']}>
                <CentersPage />
              </PrivateRoute>
            }
          />
          
          <Route
            path="/clients"
            element={
              <PrivateRoute requiredRoles={['super_admin', 'admin', 'manager']}>
                <ClientsPage />
              </PrivateRoute>
            }
          />
          
          <Route
            path="/bookings"
            element={
              <PrivateRoute requiredRoles={['super_admin', 'admin', 'manager']}>
                <BookingsPage />
              </PrivateRoute>
            }
          />
          
          <Route
            path="/seats"
            element={
              <PrivateRoute requiredRoles={['super_admin', 'admin']}>
                <SeatsPage />
              </PrivateRoute>
            }
          />
          
          <Route
            path="/expenses"
            element={
              <PrivateRoute requiredRoles={['super_admin', 'admin', 'manager']}>
                <ExpensesPage />
              </PrivateRoute>
            }
          />

          <Route
            path="/users"
            element={
              <PrivateRoute requiredRoles={['super_admin', 'admin']}>
                <UsersPage />
              </PrivateRoute>
            }
          />

          <Route
            path="/settings"
            element={
              <PrivateRoute>
                <SettingsPage />
              </PrivateRoute>
            }
          />

          <Route
            path="/notifications"
            element={
              <PrivateRoute>
                <NotificationsPage />
              </PrivateRoute>
            }
          />

          <Route
            path="/reports"
            element={
              <PrivateRoute requiredRoles={['super_admin', 'admin', 'manager']}>
                <ReportsPage />
              </PrivateRoute>
            }
          />

          <Route
            path="/calendar"
            element={
              <PrivateRoute requiredRoles={['super_admin', 'admin', 'manager']}>
                <CalendarPage />
              </PrivateRoute>
            }
          />

          <Route
            path="/floorplan"
            element={
              <PrivateRoute requiredRoles={['super_admin', 'admin']}>
                <FloorPlanPage />
              </PrivateRoute>
            }
          />
          
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
