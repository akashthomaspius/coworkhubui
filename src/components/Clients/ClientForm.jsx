import React, { useState, useEffect } from 'react';
import Input from '../Common/Input';
import Button from '../Common/Button';
import '../styles/clients.css';

const ClientForm = ({ client, onSubmit, onCancel, loading }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    plan: 'Hot Desk',
    amount: '',
    status: 'active',
    joinDate: new Date().toISOString().split('T')[0],
    seatNumber: '',
    centerId: '',
  });

  const [errors, setErrors] = useState({});
  const [centers, setCenters] = useState([]);

  useEffect(() => {
    if (client) {
      setFormData({
        ...client,
        joinDate: client.joinDate ? new Date(client.joinDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
      });
    }
    fetchCenters();
  }, [client]);

  const fetchCenters = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/centers', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
        }
      });
      const data = await response.json();
      if (data.data) {
        setCenters(Array.isArray(data.data) ? data.data : []);
      }
    } catch (err) {
      console.error('Failed to fetch centers:', err);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Client name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.plan) newErrors.plan = 'Plan is required';
    if (!formData.amount) newErrors.amount = 'Amount is required';
    if (formData.amount && isNaN(parseFloat(formData.amount))) newErrors.amount = 'Amount must be a number';
    if (!formData.centerId) newErrors.centerId = 'Center is required';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length === 0) {
      onSubmit(formData);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <form className="client-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <Input
          label="Client Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          required
        />
        <Input
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          required
        />
      </div>

      <div className="form-row">
        <Input
          label="Phone"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          error={errors.phone}
          required
        />
        <Input
          label="Seat Number"
          name="seatNumber"
          value={formData.seatNumber}
          onChange={handleChange}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Plan <span className="required">*</span></label>
          <select
            name="plan"
            value={formData.plan}
            onChange={handleChange}
            className="form-select"
          >
            <option value="Hot Desk">Hot Desk</option>
            <option value="Monthly Desk">Monthly Desk</option>
            <option value="Yearly">Yearly</option>
            <option value="Meeting Room">Meeting Room</option>
          </select>
          {errors.plan && <span className="error-message">{errors.plan}</span>}
        </div>
        <Input
          label="Amount"
          name="amount"
          type="number"
          step="0.01"
          value={formData.amount}
          onChange={handleChange}
          error={errors.amount}
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Center <span className="required">*</span></label>
          <select
            name="centerId"
            value={formData.centerId}
            onChange={handleChange}
            className="form-select"
          >
            <option value="">Select a center</option>
            {centers.map((center) => (
              <option key={center.id} value={center.id}>
                {center.name}
              </option>
            ))}
          </select>
          {errors.centerId && <span className="error-message">{errors.centerId}</span>}
        </div>
        <Input
          label="Join Date"
          name="joinDate"
          type="date"
          value={formData.joinDate}
          onChange={handleChange}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="form-select"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </div>

      <div className="form-actions">
        <Button type="submit" disabled={loading}>
          {loading ? 'Saving...' : client ? 'Update Client' : 'Create Client'}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default ClientForm;
