import React, { useState } from 'react';
import { seatsService } from '../../services/seatsService';
import MainLayout from '../../components/Layout/MainLayout';
import Button from '../../components/Common/Button';
import Loading from '../../components/Common/Loading';
import ErrorMessage from '../../components/Common/ErrorMessage';
import '../styles/floorplan.css';

const FloorPlanPage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [seats, setSeats] = useState([]);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [gridSize, setGridSize] = useState(20);
  const [showGrid, setShowGrid] = useState(true);

  React.useEffect(() => {
    fetchSeats();
  }, []);

  const fetchSeats = async () => {
    try {
      setLoading(true);
      const data = await seatsService.getAllSeats();
      setSeats(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Failed to fetch seats');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'available': '#4caf50',
      'occupied': '#2196f3',
      'maintenance': '#ff9800'
    };
    return colors[status] || '#757575';
  };

  const getTypeIcon = (type) => {
    return type === 'desk' ? '🖥️' : '📋';
  };

  const handleCanvasClick = (e) => {
    if (e.target.className === 'floor-plan-canvas') {
      setSelectedSeat(null);
    }
  };

  return (
    <MainLayout>
      <div className="floorplan-page">
        <div className="page-header">
          <h1>Seat Floor Plan</h1>
          <div className="floorplan-controls">
            <label>
              <input
                type="checkbox"
                checked={showGrid}
                onChange={(e) => setShowGrid(e.target.checked)}
              />
              Show Grid
            </label>
            <label>
              Grid Size:
              <input
                type="range"
                min="10"
                max="40"
                value={gridSize}
                onChange={(e) => setGridSize(parseInt(e.target.value))}
              />
              {gridSize}px
            </label>
            <Button onClick={fetchSeats} className="btn-secondary">
              Refresh
            </Button>
          </div>
        </div>

        {error && <ErrorMessage message={error} />}

        {loading ? (
          <Loading />
        ) : (
          <div className="floorplan-layout">
            <div className="floorplan-canvas-wrapper">
              <div
                className={`floor-plan-canvas ${showGrid ? 'show-grid' : ''}`}
                style={{ backgroundSize: `${gridSize}px ${gridSize}px` }}
                onClick={handleCanvasClick}
              >
                {seats.map(seat => (
                  <div
                    key={seat.id}
                    className={`seat-item ${seat.type} ${seat.status} ${selectedSeat?.id === seat.id ? 'selected' : ''}`}
                    style={{
                      left: `${seat.xPosition || 50}px`,
                      top: `${seat.yPosition || 50}px`,
                      backgroundColor: getStatusColor(seat.status)
                    }}
                    onClick={() => setSelectedSeat(seat)}
                    title={seat.seatNumber}
                  >
                    <span className="seat-icon">{getTypeIcon(seat.type)}</span>
                    <span className="seat-label">{seat.seatNumber}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="floorplan-sidebar">
              <h3>Seat Legend</h3>
              <div className="legend">
                <div className="legend-item">
                  <div className="legend-color available"></div>
                  <span>Available</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color occupied"></div>
                  <span>Occupied</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color maintenance"></div>
                  <span>Maintenance</span>
                </div>
              </div>

              {selectedSeat && (
                <div className="seat-info">
                  <h4>{selectedSeat.seatNumber}</h4>
                  <div className="info-row">
                    <span>Type:</span>
                    <span>{selectedSeat.type === 'desk' ? '🖥️ Desk' : '📋 Meeting Room'}</span>
                  </div>
                  <div className="info-row">
                    <span>Status:</span>
                    <span className="status" style={{ backgroundColor: getStatusColor(selectedSeat.status) }}>
                      {selectedSeat.status}
                    </span>
                  </div>
                  <div className="info-row">
                    <span>Floor:</span>
                    <span>{selectedSeat.floor || 'N/A'}</span>
                  </div>
                  {selectedSeat.clientName && (
                    <div className="info-row">
                      <span>Client:</span>
                      <span>{selectedSeat.clientName}</span>
                    </div>
                  )}
                  <div className="info-row">
                    <span>Position:</span>
                    <span>({selectedSeat.xPosition || 0}, {selectedSeat.yPosition || 0})</span>
                  </div>
                </div>
              )}

              <div className="stats">
                <h4>Statistics</h4>
                <div className="stat-row">
                  <span>Total Seats:</span>
                  <strong>{seats.length}</strong>
                </div>
                <div className="stat-row">
                  <span>Available:</span>
                  <strong>{seats.filter(s => s.status === 'available').length}</strong>
                </div>
                <div className="stat-row">
                  <span>Occupied:</span>
                  <strong>{seats.filter(s => s.status === 'occupied').length}</strong>
                </div>
                <div className="stat-row">
                  <span>Maintenance:</span>
                  <strong>{seats.filter(s => s.status === 'maintenance').length}</strong>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default FloorPlanPage;
