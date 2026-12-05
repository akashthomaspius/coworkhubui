import React from 'react';

const ReportSummary = ({ stats, reportType, year, month, months }) => {
  if (!stats) return null;

  return (
    <div className="report-summary">
      <div className="summary-header">
        <h2>
          {reportType === 'monthly'
            ? `${months[month - 1]} ${year}`
            : `Year ${year}`}
        </h2>
      </div>

      <div className="summary-cards">
        <div className="summary-card">
          <div className="card-label">Total Revenue</div>
          <div className="card-value">${(stats.revenue || 0).toFixed(2)}</div>
          <div className="card-unit">Income from clients</div>
        </div>

        <div className="summary-card">
          <div className="card-label">Total Expenses</div>
          <div className="card-value">${(stats.expenses || 0).toFixed(2)}</div>
          <div className="card-unit">Operational costs</div>
        </div>

        <div className="summary-card profit">
          <div className="card-label">Net Profit</div>
          <div className="card-value">
            ${((stats.revenue || 0) - (stats.expenses || 0)).toFixed(2)}
          </div>
          <div className="card-unit">
            {((stats.revenue || 0) - (stats.expenses || 0)) >= 0 ? '📈 Positive' : '📉 Negative'}
          </div>
        </div>

        <div className="summary-card">
          <div className="card-label">Active Clients</div>
          <div className="card-value">{stats.activeClients || 0}</div>
          <div className="card-unit">Out of {stats.totalClients || 0} total</div>
        </div>

        <div className="summary-card">
          <div className="card-label">Occupancy Rate</div>
          <div className="card-value">{stats.occupancy || 0}%</div>
          <div className="card-unit">Seat utilization</div>
        </div>

        <div className="summary-card">
          <div className="card-label">Bookings</div>
          <div className="card-value">{(stats.bookings?.confirmed || 0) + (stats.bookings?.pending || 0)}</div>
          <div className="card-unit">
            {stats.bookings?.confirmed || 0} confirmed, {stats.bookings?.pending || 0} pending
          </div>
        </div>
      </div>

      <div className="detailed-breakdown">
        <div className="breakdown-section">
          <h3>Seat Status</h3>
          <div className="breakdown-items">
            <div className="breakdown-item">
              <span className="label">Total Seats:</span>
              <span className="value">{stats.seats?.total || 0}</span>
            </div>
            <div className="breakdown-item">
              <span className="label">Occupied:</span>
              <span className="value occupied">{stats.seats?.occupied || 0}</span>
            </div>
            <div className="breakdown-item">
              <span className="label">Available:</span>
              <span className="value available">{stats.seats?.available || 0}</span>
            </div>
          </div>
        </div>

        <div className="breakdown-section">
          <h3>Client Status</h3>
          <div className="breakdown-items">
            <div className="breakdown-item">
              <span className="label">Active:</span>
              <span className="value active">{stats.activeClients || 0}</span>
            </div>
            <div className="breakdown-item">
              <span className="label">Inactive:</span>
              <span className="value">{(stats.totalClients || 0) - (stats.activeClients || 0)}</span>
            </div>
          </div>
        </div>

        <div className="breakdown-section">
          <h3>Booking Status</h3>
          <div className="breakdown-items">
            <div className="breakdown-item">
              <span className="label">Confirmed:</span>
              <span className="value confirmed">{stats.bookings?.confirmed || 0}</span>
            </div>
            <div className="breakdown-item">
              <span className="label">Pending:</span>
              <span className="value pending">{stats.bookings?.pending || 0}</span>
            </div>
            <div className="breakdown-item">
              <span className="label">Cancelled:</span>
              <span className="value cancelled">{stats.bookings?.cancelled || 0}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportSummary;
