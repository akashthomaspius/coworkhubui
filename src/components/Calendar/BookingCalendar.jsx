import React, { useState } from 'react';
import Button from '../Common/Button';

const BookingCalendar = ({ bookings, onSelectDate, onSelectBooking }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const handleDateClick = (day) => {
    const selectedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    onSelectDate(selectedDate);
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const getBookingsForDate = (day) => {
    const dateStr = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
      .toISOString()
      .split('T')[0];
    return (bookings || []).filter(b => {
      const bookingDate = new Date(b.date || b.createdAt).toISOString().split('T')[0];
      return bookingDate === dateStr;
    });
  };

  const days = Array.from({ length: firstDay }, () => null).concat(
    Array.from({ length: daysInMonth }, (_, i) => i + 1)
  );

  return (
    <div className="booking-calendar">
      <div className="calendar-header">
        <button onClick={handlePrevMonth} className="nav-btn">←</button>
        <h3>{monthName}</h3>
        <button onClick={handleNextMonth} className="nav-btn">→</button>
      </div>

      <div className="calendar-weekdays">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="weekday">{day}</div>
        ))}
      </div>

      <div className="calendar-days">
        {days.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} className="day empty"></div>;
          }

          const dayBookings = getBookingsForDate(day);
          const hasBookings = dayBookings.length > 0;
          const isToday = new Date().toDateString() === new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toDateString();

          return (
            <div
              key={day}
              className={`day ${isToday ? 'today' : ''} ${hasBookings ? 'has-bookings' : ''}`}
              onClick={() => handleDateClick(day)}
            >
              <span className="day-number">{day}</span>
              {hasBookings && (
                <div className="booking-indicators">
                  {dayBookings.slice(0, 2).map((booking, idx) => (
                    <span
                      key={idx}
                      className={`booking-dot ${booking.status}`}
                      title={booking.resourceName}
                    />
                  ))}
                  {dayBookings.length > 2 && (
                    <span className="booking-more">+{dayBookings.length - 2}</span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="calendar-legend">
        <div className="legend-item">
          <span className="dot confirmed"></span>
          <span>Confirmed</span>
        </div>
        <div className="legend-item">
          <span className="dot pending"></span>
          <span>Pending</span>
        </div>
        <div className="legend-item">
          <span className="dot rejected"></span>
          <span>Rejected</span>
        </div>
        <div className="legend-item">
          <span className="dot cancelled"></span>
          <span>Cancelled</span>
        </div>
      </div>
    </div>
  );
};

export default BookingCalendar;
