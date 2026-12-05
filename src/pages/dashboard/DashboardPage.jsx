import React, { useEffect, useState } from 'react';
import useAuth from '../../hooks/useAuth';
import MainLayout from '../../components/Layout/MainLayout';
import StatCard from '../../components/Dashboard/StatCard';
import RevenueTrendChart from '../../components/Dashboard/RevenueTrendChart';
import ExpenseBreakdownChart from '../../components/Dashboard/ExpenseBreakdownChart';
import Loading from '../../components/Common/Loading';
import ErrorMessage from '../../components/Common/ErrorMessage';
import { dashboardService } from '../../services/dashboardService';
import './styles/dashboard.css';

const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [revenueData, setRevenueData] = useState([]);
  const [expenseData, setExpenseData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch dashboard stats
        const statsResponse = await dashboardService.getStats();
        setStats(statsResponse.data);

        // Fetch revenue trend data
        const revenueResponse = await dashboardService.getRevenueTrend();
        setRevenueData(revenueResponse.data || []);

        // Fetch expense breakdown data
        const expenseResponse = await dashboardService.getExpenseBreakdown();
        setExpenseData(expenseResponse.data || []);
      } catch (err) {
        setError(err.message || 'Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return <MainLayout><Loading /></MainLayout>;
  if (error) return <MainLayout><ErrorMessage message={error} /></MainLayout>;

  return (
    <MainLayout>
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>Dashboard</h1>
          <p className="dashboard-subtitle">Welcome back, {user?.name}!</p>
        </div>

        {/* Stats Cards Grid */}
        <div className="stats-grid">
          {stats && (
            <>
              <StatCard
                title="Total Revenue"
                value={`$${stats.totalRevenue?.toLocaleString() || 0}`}
                color="blue"
                trend={{ direction: 'up', percentage: 12, label: 'vs last month' }}
              />
              <StatCard
                title="Total Expenses"
                value={`$${stats.totalExpenses?.toLocaleString() || 0}`}
                color="red"
                trend={{ direction: 'down', percentage: 8, label: 'vs last month' }}
              />
              <StatCard
                title="Active Centers"
                value={stats.activeCenters || 0}
                color="green"
                trend={{ direction: 'up', percentage: 5, label: 'vs last month' }}
              />
              <StatCard
                title="Total Members"
                value={stats.totalMembers || 0}
                color="purple"
                trend={{ direction: 'up', percentage: 15, label: 'vs last month' }}
              />
            </>
          )}
        </div>

        {/* Charts Section */}
        <div className="charts-grid">
          <RevenueTrendChart data={revenueData} />
          <ExpenseBreakdownChart data={expenseData} />
        </div>
      </div>
    </MainLayout>
  );
};

export default DashboardPage;


