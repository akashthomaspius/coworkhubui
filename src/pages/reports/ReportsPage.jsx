import React, { useState, useEffect } from 'react';
import { reportsService } from '../../services/reportsService';
import MainLayout from '../../components/Layout/MainLayout';
import Loading from '../../components/Common/Loading';
import ErrorMessage from '../../components/Common/ErrorMessage';
import Button from '../../components/Common/Button';
import ReportCharts from '../../components/Reports/ReportCharts';
import ReportSummary from '../../components/Reports/ReportSummary';
import '../styles/reports.css';

const ReportsPage = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState(null);
  const [trend, setTrend] = useState([]);
  
  const currentDate = new Date();
  const [year, setYear] = useState(currentDate.getFullYear());
  const [month, setMonth] = useState(currentDate.getMonth() + 1);
  const [reportType, setReportType] = useState('monthly');

  useEffect(() => {
    fetchReportData();
  }, [year, month, reportType]);

  const fetchReportData = async () => {
    try {
      setLoading(true);
      setError(null);

      let statsData;
      if (reportType === 'monthly') {
        statsData = await reportsService.getMonthlyReport(year, month);
      } else {
        statsData = await reportsService.getAnnualReport(year);
      }

      const trendData = await reportsService.getRevenueTrend();

      setStats(statsData);
      setTrend(Array.isArray(trendData) ? trendData : []);
    } catch (err) {
      setError(err.message || 'Failed to fetch report data');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async () => {
    try {
      setError(null);
      const blob = await reportsService.exportReport(reportType, year, month);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `report-${reportType}-${year}-${month || ''}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      setError(err.message || 'Failed to export report');
    }
  };

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const years = Array.from({ length: 5 }, (_, i) => currentDate.getFullYear() - i);

  return (
    <MainLayout>
      <div className="reports-page">
        <div className="page-header">
          <h1>Reports & Analytics</h1>
        </div>

        {error && <ErrorMessage message={error} />}

        <div className="reports-controls">
          <div className="control-group">
            <label>Report Type:</label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="control-select"
            >
              <option value="monthly">Monthly</option>
              <option value="annual">Annual</option>
            </select>
          </div>

          {reportType === 'monthly' && (
            <>
              <div className="control-group">
                <label>Month:</label>
                <select
                  value={month}
                  onChange={(e) => setMonth(parseInt(e.target.value))}
                  className="control-select"
                >
                  {months.map((m, i) => (
                    <option key={i} value={i + 1}>{m}</option>
                  ))}
                </select>
              </div>

              <div className="control-group">
                <label>Year:</label>
                <select
                  value={year}
                  onChange={(e) => setYear(parseInt(e.target.value))}
                  className="control-select"
                >
                  {years.map(y => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>
            </>
          )}

          {reportType === 'annual' && (
            <div className="control-group">
              <label>Year:</label>
              <select
                value={year}
                onChange={(e) => setYear(parseInt(e.target.value))}
                className="control-select"
              >
                {years.map(y => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
          )}

          <Button
            onClick={handleExport}
            className="btn-primary"
          >
            Export as CSV
          </Button>
        </div>

        {loading ? (
          <Loading />
        ) : (
          <>
            {stats && (
              <ReportSummary
                stats={stats}
                reportType={reportType}
                year={year}
                month={month}
                months={months}
              />
            )}

            {trend && trend.length > 0 && (
              <ReportCharts
                trend={trend}
                stats={stats}
              />
            )}

            {(!trend || trend.length === 0) && (
              <div className="no-data">
                <p>No data available for the selected period</p>
              </div>
            )}
          </>
        )}
      </div>
    </MainLayout>
  );
};

export default ReportsPage;
