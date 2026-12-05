import React, { useEffect, useState } from 'react';
import MainLayout from '../../components/Layout/MainLayout';
import ClientsTable from '../../components/Clients/ClientsTable';
import ClientForm from '../../components/Clients/ClientForm';
import Button from '../../components/Common/Button';
import Modal from '../../components/Common/Modal';
import ConfirmDialog from '../../components/Common/ConfirmDialog';
import Loading from '../../components/Common/Loading';
import ErrorMessage from '../../components/Common/ErrorMessage';
import { clientsService } from '../../services/clientsService';
import '../../components/styles/clients.css';

const ClientsPage = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await clientsService.getAllClients();
      console.log('Clients response after service:', response);
      
      let clientsData = [];
      if (response.data) {
        clientsData = Array.isArray(response.data) ? response.data : [];
      } else if (Array.isArray(response)) {
        clientsData = response;
      }
      
      console.log('Final clients data:', clientsData);
      setClients(clientsData);
    } catch (err) {
      console.error('Error fetching clients:', err);
      setError(err.message || 'Failed to load clients');
      setClients([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddClient = () => {
    setSelectedClient(null);
    setShowForm(true);
  };

  const handleEditClient = (client) => {
    setSelectedClient(client);
    setShowForm(true);
  };

  const handleDeleteClient = (clientId) => {
    setPendingDeleteId(clientId);
    setShowConfirmDelete(true);
  };

  const handleConfirmDelete = async () => {
    if (pendingDeleteId) {
      try {
        await clientsService.deleteClient(pendingDeleteId);
        setClients(clients.filter((c) => c.id !== pendingDeleteId));
        setShowConfirmDelete(false);
        setPendingDeleteId(null);
      } catch (err) {
        setError(err.message || 'Failed to delete client');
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
      if (selectedClient) {
        console.log('Updating client:', selectedClient.id, formData);
        await clientsService.updateClient(selectedClient.id, formData);
      } else {
        console.log('Creating new client:', formData);
        const result = await clientsService.createClient(formData);
        console.log('Create client response:', result);
      }
      console.log('Fetching updated clients list...');
      await fetchClients();
      setShowForm(false);
      setSelectedClient(null);
    } catch (err) {
      console.error('Error saving client:', err);
      setError(err.message || 'Failed to save client');
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="clients-container">
        <div className="clients-header">
          <div className="header-content">
            <h1>Clients Management</h1>
            <p className="header-subtitle">Manage your coworking members</p>
          </div>
          <Button onClick={handleAddClient}>+ New Client</Button>
        </div>

        {error && <ErrorMessage message={error} />}

        {loading ? (
          <Loading />
        ) : (
          <ClientsTable
            clients={clients}
            onEdit={handleEditClient}
            onDelete={handleDeleteClient}
            loading={loading}
          />
        )}

        <Modal
          isOpen={showForm}
          onClose={() => setShowForm(false)}
          title={selectedClient ? 'Edit Client' : 'Create New Client'}
        >
          <ClientForm
            client={selectedClient}
            onSubmit={handleSubmitForm}
            onCancel={() => setShowForm(false)}
            loading={formLoading}
          />
        </Modal>

        <ConfirmDialog
          isOpen={showConfirmDelete}
          title="Delete Client"
          message="Are you sure you want to delete this client? This action cannot be undone."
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

export default ClientsPage;
