import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import '../../components/styles/seats.css';

const SeatForm = ({ isOpen, seat, centers, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    number: '',
    type: 'desk',
    floor: 1,
    status: 'available',
    centerId: '',
    clientId: '',
    clientName: '',
    x: 0,
    y: 0,
    width: 60,
    height: 40
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (seat) {
      setFormData({
        number: seat.number || '',
        type: seat.type || 'desk',
        floor: seat.floor || 1,
        status: seat.status || 'available',
        centerId: seat.centerId || '',
        clientId: seat.clientId || '',
        clientName: seat.clientName || '',
        x: seat.x || 0,
        y: seat.y || 0,
        width: seat.width || 60,
        height: seat.height || 40
      });
    } else {
      setFormData({
        number: '',
        type: 'desk',
        floor: 1,
        status: 'available',
        centerId: '',
        clientId: '',
        clientName: '',
        x: 0,
        y: 0,
        width: 60,
        height: 40
      });
    }
    setErrors({});
  }, [seat, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'floor' || name === 'x' || name === 'y' || name === 'width' || name === 'height'
        ? Number(value)
        : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.number.trim()) newErrors.number = 'Seat number is required';
    if (!formData.centerId) newErrors.centerId = 'Center is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{seat ? 'Edit Seat' : 'New Seat'}</h2>
          <button className="modal-close" onClick={onCancel}>
            <X size={24} />
          </button>
        </div>

        <form className="seat-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="number">Seat Number <span className="required">*</span></label>
              <input
                type="text"
                id="number"
                name="number"
                value={formData.number}
                onChange={handleChange}
                className={errors.number ? 'input-error' : ''}
                placeholder="e.g., A-101, B-205"
              />
              {errors.number && <span className="error-message">{errors.number}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="centerId">Center <span className="required">*</span></label>
              <select
                id="centerId"
                name="centerId"
                value={formData.centerId}
                onChange={handleChange}
                className={errors.centerId ? 'input-error' : ''}
              >
                <option value="">Select a center</option>
                {centers.map(center => (
                  <option key={center.id} value={center.id}>
                    {center.name}
                  </option>
                ))}
              </select>
              {errors.centerId && <span className="error-message">{errors.centerId}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="type">Type</label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option value="desk">Desk</option>
                <option value="meeting">Meeting Room</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="floor">Floor</label>
              <input
                type="number"
                id="floor"
                name="floor"
                value={formData.floor}
                onChange={handleChange}
                min="1"
              />
            </div>

            <div className="form-group">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="available">Available</option>
                <option value="occupied">Occupied</option>
                <option value="maintenance">Maintenance</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="clientName">Client Name</label>
              <input
                type="text"
                id="clientName"
                name="clientName"
                value={formData.clientName}
                onChange={handleChange}
                placeholder="Optional"
              />
            </div>

            <div className="form-group">
              <label htmlFor="x">X Position</label>
              <input
                type="number"
                id="x"
                name="x"
                value={formData.x}
                onChange={handleChange}
                min="0"
              />
            </div>

            <div className="form-group">
              <label htmlFor="y">Y Position</label>
              <input
                type="number"
                id="y"
                name="y"
                value={formData.y}
                onChange={handleChange}
                min="0"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="width">Width</label>
              <input
                type="number"
                id="width"
                name="width"
                value={formData.width}
                onChange={handleChange}
                min="1"
              />
            </div>

            <div className="form-group">
              <label htmlFor="height">Height</label>
              <input
                type="number"
                id="height"
                name="height"
                value={formData.height}
                onChange={handleChange}
                min="1"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {seat ? 'Update Seat' : 'Create Seat'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SeatForm;
