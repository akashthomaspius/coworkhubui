import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import '../../components/styles/seats.css';

const SeatsTable = ({ seats, onEdit, onDelete }) => {
  const getTypeColor = (type) => {
    return type === 'meeting' ? 'type-meeting' : 'type-desk';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return 'status-available';
      case 'occupied':
        return 'status-occupied';
      case 'maintenance':
        return 'status-maintenance';
      default:
        return 'status-available';
    }
  };

  if (!Array.isArray(seats) || seats.length === 0) {
    return <div className="table-empty">No seats to display</div>;
  }

  return (
    <div className="table-wrapper">
      <table className="seats-table">
        <thead>
          <tr>
            <th>Seat Number</th>
            <th>Type</th>
            <th>Floor</th>
            <th>Client</th>
            <th>Center</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {seats.map((seat) => (
            <tr key={seat.id}>
              <td className="cell-name">{seat.number}</td>
              <td>
                <span className={`type-badge ${getTypeColor(seat.type)}`}>
                  {seat.type}
                </span>
              </td>
              <td>{seat.floor}</td>
              <td>{seat.client?.name || seat.clientName || '-'}</td>
              <td>{seat.center?.name || '-'}</td>
              <td>
                <span className={`status-badge ${getStatusColor(seat.status)}`}>
                  {seat.status}
                </span>
              </td>
              <td>
                <div className="cell-actions">
                  <button
                    className="btn btn-sm btn-secondary"
                    onClick={() => onEdit(seat)}
                    title="Edit seat"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => onDelete(seat)}
                    title="Delete seat"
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

export default SeatsTable;
