import React, { useEffect, useState } from 'react';
import MainLayout from '../../components/Layout/MainLayout';
import CentersTable from '../../components/Centers/CentersTable';
import CenterForm from '../../components/Centers/CenterForm';
import Button from '../../components/Common/Button';
import Modal from '../../components/Common/Modal';
import ConfirmDialog from '../../components/Common/ConfirmDialog';
import Loading from '../../components/Common/Loading';
import ErrorMessage from '../../components/Common/ErrorMessage';
import { centersService } from '../../services/centersService';
import '../../components/styles/centers.css';

const CentersPage = () => {
  const [centers, setCenters] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedCenter, setSelectedCenter] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  useEffect(() => {
    fetchCenters();
  }, []);

  const fetchCenters = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await centersService.getAllCenters();
      console.log('Centers response after service:', response);
      
      // Response structure is: { success: true, data: [...] }
      let centersData = [];
      if (response.data) {
        centersData = Array.isArray(response.data) ? response.data : [];
      } else if (Array.isArray(response)) {
        centersData = response;
      }
      
      console.log('Final centers data:', centersData);
      setCenters(centersData);
    } catch (err) {
      console.error('Error fetching centers:', err);
      setError(err.message || 'Failed to load centers');
      setCenters([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCenter = () => {
    setSelectedCenter(null);
    setShowForm(true);
  };

  const handleEditCenter = (center) => {
    setSelectedCenter(center);
    setShowForm(true);
  };

  const handleDeleteCenter = (centerId) => {
    setPendingDeleteId(centerId);
    setShowConfirmDelete(true);
  };

  const handleConfirmDelete = async () => {
    if (pendingDeleteId) {
      try {
        await centersService.deleteCenter(pendingDeleteId);
        setCenters(centers.filter((c) => c.id !== pendingDeleteId));
        setShowConfirmDelete(false);
        setPendingDeleteId(null);
      } catch (err) {
        setError(err.message || 'Failed to delete center');
        setShowConfirmDelete(false);
        setPendingDeleteId(null);
      }
    }
  };

  const handleCancelDelete = () => {
    setShowConfirmDelete(false);
    setPendingDeleteId(null);
  };

  const handleSubmitForm = async (formData) => {
    try {
      setFormLoading(true);
      setError(null);
      if (selectedCenter) {
        console.log('Updating center:', selectedCenter.id, formData);
        await centersService.updateCenter(selectedCenter.id, formData);
      } else {
        console.log('Creating new center:', formData);
        const result = await centersService.createCenter(formData);
        console.log('Create center response:', result);
      }
      console.log('Fetching updated centers list...');
      await fetchCenters();
      setShowForm(false);
      setSelectedCenter(null);
    } catch (err) {
      console.error('Error saving center:', err);
      setError(err.message || 'Failed to save center');
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="centers-container">
        <div className="centers-header">
          <div className="header-content">
            <h1>Centers Management</h1>
            <p className="header-subtitle">Manage your coworking centers</p>
          </div>
          <Button onClick={handleAddCenter}>+ New Center</Button>
        </div>

        {error && <ErrorMessage message={error} />}

        {loading ? (
          <Loading />
        ) : (
          <CentersTable
            centers={centers}
            onEdit={handleEditCenter}
            onDelete={handleDeleteCenter}
            loading={loading}
          />
        )}

        <Modal
          isOpen={showForm}
          onClose={() => setShowForm(false)}
          title={selectedCenter ? 'Edit Center' : 'Create New Center'}
        >
          <CenterForm
            center={selectedCenter}
            onSubmit={handleSubmitForm}
            onCancel={() => setShowForm(false)}
            loading={formLoading}
          />
        </Modal>

        <ConfirmDialog
          isOpen={showConfirmDelete}
          title="Delete Center"
          message="Are you sure you want to delete this center? This action cannot be undone."
          confirmText="Delete"
          cancelText="Cancel"
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
          isDangerous={true}
        />
      </div>
    </MainLayout>
  );
};

export default CentersPage;




