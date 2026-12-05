import React from 'react';
import Button from '../Common/Button';
import '../styles/clients.css';

const ClientsTable = ({ clients, onEdit, onDelete, loading }) => {
  const clientsList = Array.isArray(clients) ? clients : [];
  
  if (loading) {
    return <div className="table-loading">Loading clients...</div>;
  }

  if (!clientsList || clientsList.length === 0) {
    return (
      <div className="table-empty">
        <p>No clients found. Create your first client to get started.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="clients-table">
        <thead>
          <tr>
            <th>Client Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Plan</th>
            <th>Amount</th>
            <th>Center</th>
            <th>Join Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {clientsList.map((client) => (
            <tr key={client.id}>
              <td className="cell-name">
                <strong>{client.name}</strong>
              </td>
              <td>{client.email}</td>
              <td>{client.phone}</td>
              <td>
                <span className="plan-badge">{client.plan}</span>
              </td>
              <td className="cell-amount">
                ${parseFloat(client.amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </td>
              <td>{client.center?.name || '-'}</td>
              <td>
                {new Date(client.joinDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })}
              </td>
              <td>
                <span className={`status-badge status-${client.status?.toLowerCase()}`}>
                  {client.status}
                </span>
              </td>
              <td className="cell-actions">
                <Button
                  variant="outline"
                  size="small"
                  onClick={() => onEdit(client)}
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  size="small"
                  onClick={() => onDelete(client.id)}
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

export default ClientsTable;
