import React, { useState, useEffect } from 'react';
import { Plus, AlertCircle } from 'lucide-react';
import { bookingsService } from '../../services/bookingsService';
import { centersService } from '../../services/centersService';
import BookingsTable from '../../components/Bookings/BookingsTable';
import BookingForm from '../../components/Bookings/BookingForm';
import ConfirmDialog from '../../components/Common/ConfirmDialog';
import MainLayout from '../../components/Layout/MainLayout';
import '../../components/styles/bookings.css';

const BookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [centers, setCenters] = useState([]);

  useEffect(() => {
    fetchBookings();
    fetchCenters();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await bookingsService.getAllBookings();
      console.log('Bookings data received:', data);
      setBookings(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error fetching bookings:', err);
      setError(err.message || 'Failed to load bookings');
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCenters = async () => {
    try {
      const data = await centersService.getAllCenters();
      setCenters(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error fetching centers:', err);
    }
  };

  const handleCreate = async (formData) => {
    try {
      setError(null);
      await bookingsService.createBooking(formData);
      setIsFormOpen(false);
      await fetchBookings();
    } catch (err) {
      setError(err.message || 'Failed to create booking');
    }
  };

  const handleUpdate = async (formData) => {
    try {
      setError(null);
      await bookingsService.updateBooking(selectedBooking.id, formData);
      setIsFormOpen(false);
      setSelectedBooking(null);
      await fetchBookings();
    } catch (err) {
      setError(err.message || 'Failed to update booking');
    }
  };

  const handleDelete = async () => {
    try {
      setError(null);
      await bookingsService.deleteBooking(selectedBooking.id);
      setIsDeleteDialogOpen(false);
      setSelectedBooking(null);
      await fetchBookings();
    } catch (err) {
      setError(err.message || 'Failed to delete booking');
    }
  };

  const handleEditClick = (booking) => {
    setSelectedBooking(booking);
    setIsFormOpen(true);
  };

  const handleDeleteClick = (booking) => {
    setSelectedBooking(booking);
    setIsDeleteDialogOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setSelectedBooking(null);
  };

  return (
    <MainLayout>
      <div className="bookings-container">
        <div className="bookings-header">
          <div className="header-content">
            <h1>Bookings</h1>
            <p className="header-subtitle">Manage meeting room and resource bookings</p>
          </div>
          <button className="btn btn-primary" onClick={() => setIsFormOpen(true)}>
            <Plus size={20} />
            New Booking
          </button>
        </div>

        {error && (
          <div className="alert alert-error">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="table-loading">Loading bookings...</div>
        ) : bookings.length === 0 ? (
          <div className="table-empty">No bookings found. Create one to get started!</div>
        ) : (
          <BookingsTable
            bookings={bookings}
            onEdit={handleEditClick}
            onDelete={handleDeleteClick}
          />
        )}

        {isFormOpen && (
          <BookingForm
            isOpen={isFormOpen}
            booking={selectedBooking}
            centers={centers}
            onSubmit={selectedBooking ? handleUpdate : handleCreate}
            onCancel={handleCloseForm}
          />
        )}

        <ConfirmDialog
          isOpen={isDeleteDialogOpen}
          title="Delete Booking"
          message={`Are you sure you want to delete the booking for "${selectedBooking?.clientName}"? This action cannot be undone.`}
          confirmText="Delete"
          cancelText="Cancel"
          isDangerous={true}
          onConfirm={handleDelete}
          onCancel={() => {
            setIsDeleteDialogOpen(false);
            setSelectedBooking(null);
          }}
        />
      </div>
    </MainLayout>
  );
};

export default BookingsPage;
