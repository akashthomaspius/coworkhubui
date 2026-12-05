import React, { useState, useEffect } from 'react';
import { Plus, AlertCircle } from 'lucide-react';
import { seatsService } from '../../services/seatsService';
import { centersService } from '../../services/centersService';
import SeatsTable from '../../components/Seats/SeatsTable';
import SeatForm from '../../components/Seats/SeatForm';
import ConfirmDialog from '../../components/Common/ConfirmDialog';
import MainLayout from '../../components/Layout/MainLayout';
import '../../components/styles/seats.css';

const SeatsPage = () => {
  const [seats, setSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [centers, setCenters] = useState([]);

  useEffect(() => {
    fetchSeats();
    fetchCenters();
  }, []);

  const fetchSeats = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await seatsService.getAllSeats();
      console.log('Seats data received:', data);
      setSeats(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error fetching seats:', err);
      setError(err.message || 'Failed to load seats');
      setSeats([]);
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
      await seatsService.createSeat(formData);
      setIsFormOpen(false);
      await fetchSeats();
    } catch (err) {
      setError(err.message || 'Failed to create seat');
    }
  };

  const handleUpdate = async (formData) => {
    try {
      setError(null);
      await seatsService.updateSeat(selectedSeat.id, formData);
      setIsFormOpen(false);
      setSelectedSeat(null);
      await fetchSeats();
    } catch (err) {
      setError(err.message || 'Failed to update seat');
    }
  };

  const handleDelete = async () => {
    try {
      setError(null);
      await seatsService.deleteSeat(selectedSeat.id);
      setIsDeleteDialogOpen(false);
      setSelectedSeat(null);
      await fetchSeats();
    } catch (err) {
      setError(err.message || 'Failed to delete seat');
    }
  };

  const handleEditClick = (seat) => {
    setSelectedSeat(seat);
    setIsFormOpen(true);
  };

  const handleDeleteClick = (seat) => {
    setSelectedSeat(seat);
    setIsDeleteDialogOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setSelectedSeat(null);
  };

  return (
    <MainLayout>
      <div className="seats-container">
        <div className="seats-header">
          <div className="header-content">
            <h1>Seats</h1>
            <p className="header-subtitle">Manage office desks and workspaces</p>
          </div>
          <button className="btn btn-primary" onClick={() => setIsFormOpen(true)}>
            <Plus size={20} />
            New Seat
          </button>
        </div>

        {error && (
          <div className="alert alert-error">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="table-loading">Loading seats...</div>
        ) : seats.length === 0 ? (
          <div className="table-empty">No seats found. Create one to get started!</div>
        ) : (
          <SeatsTable
            seats={seats}
            onEdit={handleEditClick}
            onDelete={handleDeleteClick}
          />
        )}

        {isFormOpen && (
          <SeatForm
            isOpen={isFormOpen}
            seat={selectedSeat}
            centers={centers}
            onSubmit={selectedSeat ? handleUpdate : handleCreate}
            onCancel={handleCloseForm}
          />
        )}

        <ConfirmDialog
          isOpen={isDeleteDialogOpen}
          title="Delete Seat"
          message={`Are you sure you want to delete seat "${selectedSeat?.number}"? This action cannot be undone.`}
          confirmText="Delete"
          cancelText="Cancel"
          isDangerous={true}
          onConfirm={handleDelete}
          onCancel={() => {
            setIsDeleteDialogOpen(false);
            setSelectedSeat(null);
          }}
        />
      </div>
    </MainLayout>
  );
};

export default SeatsPage;
