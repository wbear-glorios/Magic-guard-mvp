import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = ({ user }) => {
  const [stats, setStats] = useState({
    totalTransactions: 0,
    suspiciousTransactions: 0,
    openAlerts: 0,
    contractsAudited: 0
  });

  const [recentAlerts, setRecentAlerts] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [transactionsRes, alertsRes, contractsRes] = await Promise.all([
        axios.get('/api/transactions'),
        axios.get('/api/alerts'),
        axios.get('/api/contracts')
      ]);

      const transactions = transactionsRes.data;
      const alerts = alertsRes.data;
      const contracts = contractsRes.data;

      setStats({
        totalTransactions: transactions.length,
        suspiciousTransactions: transactions.filter(t => t.status === 'suspicious').length,
        openAlerts: alerts.filter(a => a.status === 'open').length,
        contractsAudited: contracts.length
      });

      setRecentAlerts(alerts.slice(0, 5));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  return (
    <div className="dashboard">
      <h1>Welcome, {user.name}!</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Transactions</h3>
          <p className="stat-number">{stats.totalTransactions}</p>
        </div>
        <div className="stat-card">
          <h3>Suspicious Transactions</h3>
          <p className="stat-number warning">{stats.suspiciousTransactions}</p>
        </div>
        <div className="stat-card">
          <h3>Open Alerts</h3>
          <p className="stat-number danger">{stats.openAlerts}</p>
        </div>
        <div className="stat-card">
          <h3>Contracts Audited</h3>
          <p className="stat-number">{stats.contractsAudited}</p>
        </div>
      </div>

      <div className="recent-alerts">
        <h2>Recent Alerts</h2>
        {recentAlerts.length === 0 ? (
          <p>No recent alerts</p>
        ) : (
          <div className="alerts-list">
            {recentAlerts.map(alert => (
              <div key={alert.id} className={`alert-item ${alert.severity}`}>
                <div className="alert-header">
                  <span className="alert-type">{alert.type}</span>
                  <span className={`severity-badge ${alert.severity}`}>
                    {alert.severity}
                  </span>
                </div>
                <p className="alert-description">{alert.description}</p>
                <span className="alert-date">
                  {new Date(alert.createdAt).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;