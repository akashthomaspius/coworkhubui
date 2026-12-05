import React from 'react';

const ReportCharts = ({ trend, stats }) => {
  if (!trend || trend.length === 0) return null;

  const maxRevenue = Math.max(...trend.map(t => Number(t.revenue) || 0), 1);
  const chartHeight = 300;

  // Calculate growth rate
  const calculateGrowthRate = () => {
    if (trend.length <= 1) return '0';
    const lastRevenue = Number(trend[trend.length - 1]?.revenue) || 0;
    const firstRevenue = Number(trend[0]?.revenue) || 0;
    if (firstRevenue === 0) return '0';
    return (((lastRevenue - firstRevenue) / firstRevenue) * 100).toFixed(1);
  };

  return (
    <div className="report-charts">
      <div className="chart-container">
        <h3>Revenue Trend (Last 12 Months)</h3>
        <div className="bar-chart">
          <div className="chart-y-axis">
            <span>${Math.round(maxRevenue)}</span>
            <span>${Math.round(maxRevenue * 0.75)}</span>
            <span>${Math.round(maxRevenue * 0.5)}</span>
            <span>${Math.round(maxRevenue * 0.25)}</span>
            <span>$0</span>
          </div>
          <div className="chart-bars">
            {trend.map((point, index) => {
              const revenue = Number(point.revenue) || 0;
              const height = (revenue / maxRevenue) * chartHeight;
              const month = point.month ? new Date(`${point.month}-01`).toLocaleDateString('en-US', { month: 'short' }) : 'N/A';

              return (
                <div key={index} className="bar-item">
                  <div
                    className="bar"
                    style={{ height: `${height}px` }}
                    title={`${month}: $${revenue.toFixed(2)}`}
                  >
                    <span className="bar-value">${Math.round(revenue)}</span>
                  </div>
                  <span className="bar-label">{month}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="chart-container">
        <h3>Financial Overview</h3>
        <div className="pie-chart-container">
          <div className="financial-breakdown">
            <div className="breakdown-row">
              <div className="breakdown-row-item">
                <span className="color-box revenue"></span>
                <span className="label">Revenue</span>
                <span className="amount">${(stats?.revenue || 0).toFixed(2)}</span>
              </div>
              <div className="percentage">
                {stats?.revenue ? Math.round((stats.revenue / (stats.revenue + stats.expenses || 1)) * 100) : 0}%
              </div>
            </div>
            <div className="breakdown-row">
              <div className="breakdown-row-item">
                <span className="color-box expense"></span>
                <span className="label">Expenses</span>
                <span className="amount">${(stats?.expenses || 0).toFixed(2)}</span>
              </div>
              <div className="percentage">
                {stats?.expenses ? Math.round((stats.expenses / (stats.revenue + stats.expenses || 1)) * 100) : 0}%
              </div>
            </div>
            <div className="breakdown-row profit">
              <div className="breakdown-row-item">
                <span className="color-box profit-color"></span>
                <span className="label">Profit</span>
                <span className="amount">${((stats?.revenue || 0) - (stats?.expenses || 0)).toFixed(2)}</span>
              </div>
              <div className="percentage">
                {((stats?.revenue || 0) - (stats?.expenses || 0)) > 0 ? '✓' : '✗'}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="chart-container">
        <h3>Key Metrics</h3>
        <div className="metrics-grid">
          <div className="metric-box">
            <div className="metric-title">Average Monthly Revenue</div>
            <div className="metric-value">
              ${trend.length > 0
                ? (trend.reduce((sum, t) => sum + (Number(t.revenue) || 0), 0) / trend.length).toFixed(2)
                : '0.00'}
            </div>
          </div>
          <div className="metric-box">
            <div className="metric-title">Average Clients/Month</div>
            <div className="metric-value">
              {trend.length > 0
                ? Math.round(trend.reduce((sum, t) => sum + (Number(t.clients) || 0), 0) / trend.length)
                : 0}
            </div>
          </div>
          <div className="metric-box">
            <div className="metric-title">Total Revenue Tracked</div>
            <div className="metric-value">
              ${trend.reduce((sum, t) => sum + (Number(t.revenue) || 0), 0).toFixed(2)}
            </div>
          </div>
          <div className="metric-box">
            <div className="metric-title">Growth Rate</div>
            <div className="metric-value">
              {calculateGrowthRate()}%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportCharts;
