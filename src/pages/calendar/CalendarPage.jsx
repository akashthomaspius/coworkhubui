import React, { useState } from 'react';
import { bookingsService } from '../../services/bookingsService';
import { seatsService } from '../../services/seatsService';
import MainLayout from '../../components/Layout/MainLayout';
import BookingCalendar from '../../components/Calendar/BookingCalendar';
import Button from '../../components/Common/Button';
import Loading from '../../components/Common/Loading';
import ErrorMessage from '../../components/Common/ErrorMessage';
import '../styles/calendar.css';

const CalendarPage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedBooking, setSelectedBooking] = useState(null);

  React.useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const data = await bookingsService.getAllBookings();
      setBookings(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectDate = (date) => {
    setSelectedDate(date);
    const dateStr = date.toISOString().split('T')[0];
    const dayBookings = bookings.filter(b => {
      const bookingDate = new Date(b.date || b.createdAt).toISOString().split('T')[0];
      return bookingDate === dateStr;
    });
    if (dayBookings.length > 0) {
      setSelectedBooking(dayBookings[0]);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'confirmed': '#4caf50',
      'pending': '#ff9800',
      'rejected': '#f44336',
      'cancelled': '#9e9e9e'
    };
    return colors[status] || '#757575';
  };

  return (
    <MainLayout>
      <div className="calendar-page">
        <div className="page-header">
          <h1>Booking Calendar</h1>
          <Button onClick={fetchBookings} className="btn-secondary">
            Refresh
          </Button>
        </div>

        {error && <ErrorMessage message={error} />}

        {loading ? (
          <Loading />
        ) : (
          <div className="calendar-layout">
            <div className="calendar-col">
              <BookingCalendar
                bookings={bookings}
                onSelectDate={handleSelectDate}
                onSelectBooking={setSelectedBooking}
              />
            </div>

            <div className="calendar-col details">
              {selectedDate ? (
                <div className="booking-details">
                  <h3>{selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</h3>
                  {bookings
                    .filter(b => {
                      const bookingDate = new Date(b.date || b.createdAt).toISOString().split('T')[0];
                      return bookingDate === selectedDate.toISOString().split('T')[0];
                    })
                    .length > 0 ? (
                    <div className="booking-list">
                      {bookings
                        .filter(b => {
                          const bookingDate = new Date(b.date || b.createdAt).toISOString().split('T')[0];
                          return bookingDate === selectedDate.toISOString().split('T')[0];
                        })
                        .map(booking => (
                          <div
                            key={booking.id}
                            className="booking-card"
                            onClick={() => setSelectedBooking(booking)}
                            style={{ borderLeftColor: getStatusColor(booking.status) }}
                          >
                            <div className="booking-time">
                              {booking.time || 'All Day'}
                            </div>
                            <div className="booking-resource">
                              {booking.resourceName || 'Resource'}
                            </div>
                            <div className="booking-client">
                              {booking.clientName || 'Client'}
                            </div>
                            <span className="booking-status" style={{ backgroundColor: getStatusColor(booking.status) }}>
                              {booking.status}
                            </span>
                          </div>
                        ))}
                    </div>
                  ) : (
                    <div className="no-bookings">
                      <p>No bookings for this date</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="no-selection">
                  <p>Select a date to view bookings</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default CalendarPage;
