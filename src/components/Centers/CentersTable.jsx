import React from 'react';
import Button from '../Common/Button';
import '../styles/centers.css';

const CentersTable = ({ centers, onEdit, onDelete, loading }) => {
  // Ensure centers is an array
  const centersList = Array.isArray(centers) ? centers : [];
  
  if (loading) {
    return <div className="table-loading">Loading centers...</div>;
  }

  if (!centersList || centersList.length === 0) {
    return (
      <div className="table-empty">
        <p>No centers found. Create your first center to get started.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="centers-table">
        <thead>
          <tr>
            <th>Center Name</th>
            <th>Address</th>
            <th>City, State</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {centersList.map((center) => (
            <tr key={center.id}>
              <td className="cell-name">
                <strong>{center.name}</strong>
              </td>
              <td>{center.address}</td>
              <td>{center.city}, {center.state} {center.zip}</td>
              <td>{center.phone}</td>
              <td>{center.email}</td>
              <td>
                <span className={`status-badge status-${center.status?.toLowerCase()}`}>
                  {center.status}
                </span>
              </td>
              <td className="cell-actions">
                <Button
                  variant="outline"
                  size="small"
                  onClick={() => onEdit(center)}
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  size="small"
                  onClick={() => onDelete(center.id)}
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

export default CentersTable;

