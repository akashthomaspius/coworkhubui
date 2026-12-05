import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import '../../components/styles/bookings.css';

const BookingsTable = ({ bookings, onEdit, onDelete }) => {
  const formatDate = (date) => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'status-confirmed';
      case 'pending':
        return 'status-pending';
      case 'rejected':
        return 'status-rejected';
      case 'cancelled':
        return 'status-cancelled';
      default:
        return 'status-pending';
    }
  };

  const getDurationLabel = (duration) => {
    return duration ? duration.replace(/([0-9]+)\s/, '$1') : '-';
  };

  if (!Array.isArray(bookings) || bookings.length === 0) {
    return <div className="table-empty">No bookings to display</div>;
  }

  return (
    <div className="table-wrapper">
      <table className="bookings-table">
        <thead>
          <tr>
            <th>Client Name</th>
            <th>Email</th>
            <th>Resource</th>
            <th>Date</th>
            <th>Time</th>
            <th>Duration</th>
            <th>Center</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr key={booking.id}>
              <td className="cell-name">{booking.clientName}</td>
              <td>{booking.email || '-'}</td>
              <td>{booking.resource}</td>
              <td>{formatDate(booking.date)}</td>
              <td>{booking.time || '-'}</td>
              <td>
                <span className="duration-badge">
                  {getDurationLabel(booking.duration)}
                </span>
              </td>
              <td>{booking.center?.name || '-'}</td>
              <td>
                <span className={`status-badge ${getStatusColor(booking.status)}`}>
                  {booking.status}
                </span>
              </td>
              <td>
                <div className="cell-actions">
                  <button
                    className="btn btn-sm btn-secondary"
                    onClick={() => onEdit(booking)}
                    title="Edit booking"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => onDelete(booking)}
                    title="Delete booking"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookingsTable;
