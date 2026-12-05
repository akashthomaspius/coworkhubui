import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import '../../components/styles/bookings.css';

const BookingForm = ({ isOpen, booking, centers, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    clientName: '',
    email: '',
    resource: '',
    date: '',
    time: '',
    duration: '1 hour',
    centerId: '',
    status: 'pending',
    notes: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (booking) {
      setFormData({
        clientName: booking.clientName || '',
        email: booking.email || '',
        resource: booking.resource || '',
        date: booking.date ? booking.date.split('T')[0] : '',
        time: booking.time || '',
        duration: booking.duration || '1 hour',
        centerId: booking.centerId || '',
        status: booking.status || 'pending',
        notes: booking.notes || ''
      });
    } else {
      const today = new Date().toISOString().split('T')[0];
      setFormData({
        clientName: '',
        email: '',
        resource: '',
        date: today,
        time: '',
        duration: '1 hour',
        centerId: '',
        status: 'pending',
        notes: ''
      });
    }
    setErrors({});
  }, [booking, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.clientName.trim()) newErrors.clientName = 'Client name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.resource.trim()) newErrors.resource = 'Resource is required';
    if (!formData.date) newErrors.date = 'Date is required';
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
          <h2>{booking ? 'Edit Booking' : 'New Booking'}</h2>
          <button className="modal-close" onClick={onCancel}>
            <X size={24} />
          </button>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="clientName">Client Name <span className="required">*</span></label>
              <input
                type="text"
                id="clientName"
                name="clientName"
                value={formData.clientName}
                onChange={handleChange}
                className={errors.clientName ? 'input-error' : ''}
                placeholder="Enter client name"
              />
              {errors.clientName && <span className="error-message">{errors.clientName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email <span className="required">*</span></label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'input-error' : ''}
                placeholder="client@example.com"
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="resource">Resource <span className="required">*</span></label>
              <input
                type="text"
                id="resource"
                name="resource"
                value={formData.resource}
                onChange={handleChange}
                className={errors.resource ? 'input-error' : ''}
                placeholder="e.g., Meeting Room A, Desk 5"
              />
              {errors.resource && <span className="error-message">{errors.resource}</span>}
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
              <label htmlFor="date">Date <span className="required">*</span></label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className={errors.date ? 'input-error' : ''}
              />
              {errors.date && <span className="error-message">{errors.date}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="time">Time</label>
              <input
                type="time"
                id="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                placeholder="HH:MM"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="duration">Duration</label>
              <select
                id="duration"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
              >
                <option value="1 hour">1 hour</option>
                <option value="2 hours">2 hours</option>
                <option value="4 hours">4 hours</option>
                <option value="Full day">Full day</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="rejected">Rejected</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Add any additional notes..."
              rows="3"
              className="form-textarea"
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {booking ? 'Update Booking' : 'Create Booking'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;
