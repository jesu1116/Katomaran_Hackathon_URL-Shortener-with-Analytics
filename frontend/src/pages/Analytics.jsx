import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';
import { ArrowLeft, Clock, Monitor, Globe, Calendar, UserCheck } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const Analytics = () => {
  const { shortCode } = useParams();
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAnalytics();
  }, [shortCode]);

  const fetchAnalytics = async () => {
    try {
      const response = await api.get(`/api/analytics/${shortCode}`);
      setVisits(response.data);
    } catch (err) {
      setError('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  // Process data for charts (Clicks over time)
  const chartData = visits.reduce((acc, visit) => {
    const date = new Date(visit.timestamp).toLocaleDateString();
    const existing = acc.find(item => item.date === date);
    if (existing) {
      existing.clicks += 1;
    } else {
      acc.push({ date, clicks: 1 });
    }
    return acc;
  }, []).reverse();

  const stats = {
    total: visits.length,
    lastVisit: visits[0]?.timestamp || null,
    topBrowser: visits.reduce((acc, v) => {
      acc[v.browser] = (acc[v.browser] || 0) + 1;
      return acc;
    }, {}),
    topDevice: visits.reduce((acc, v) => {
      acc[v.deviceType] = (acc[v.deviceType] || 0) + 1;
      return acc;
    }, {})
  };

  const getTopItem = (obj) => {
    return Object.keys(obj).reduce((a, b) => obj[a] > obj[b] ? a : b, 'N/A');
  };

  if (loading) return <div className="loading fade-in">Loading analytics...</div>;

  return (
    <div className="analytics-page fade-in">
      <div className="analytics-header">
        <Link to="/dashboard" className="back-link">
          <ArrowLeft size={20} />
          Back to Dashboard
        </Link>
        <h1>Analytics - <span className="text-primary">{shortCode}</span></h1>
      </div>

      <div className="stats-grid">
        <div className="stat-card glass-card">
          <div className="stat-icon"><UserCheck color="var(--primary)" /></div>
          <div className="stat-val">{stats.total}</div>
          <div className="stat-label">Total Clicks</div>
        </div>
        <div className="stat-card glass-card">
          <div className="stat-icon"><Clock color="var(--secondary)" /></div>
          <div className="stat-val">{stats.lastVisit ? new Date(stats.lastVisit).toLocaleTimeString() : 'N/A'}</div>
          <div className="stat-label">Last Visited</div>
        </div>
        <div className="stat-card glass-card">
          <div className="stat-icon"><Globe color="var(--success)" /></div>
          <div className="stat-val">{getTopItem(stats.topBrowser)}</div>
          <div className="stat-label">Top Browser</div>
        </div>
        <div className="stat-card glass-card">
          <div className="stat-icon"><Monitor color="#f59e0b" /></div>
          <div className="stat-val">{getTopItem(stats.topDevice)}</div>
          <div className="stat-label">Top Device</div>
        </div>
      </div>

      <div className="chart-section glass-card">
        <h3>Click Trends</h3>
        <div className="chart-container">
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="date" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <Tooltip 
                  contentStyle={{ background: 'var(--bg-dark)', border: '1px solid var(--glass-border)', borderRadius: '0.5rem' }}
                  itemStyle={{ color: 'var(--primary)' }}
                />
                <Area type="monotone" dataKey="clicks" stroke="var(--primary)" fillOpacity={1} fill="url(#colorClicks)" />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="no-data">No click data available yet.</div>
          )}
        </div>
      </div>

      <div className="history-section glass-card">
        <h3>Recent Visits</h3>
        <div className="history-table-container">
          <table className="history-table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>IP Address</th>
                <th>Browser</th>
                <th>Device</th>
              </tr>
            </thead>
            <tbody>
              {visits.map(visit => (
                <tr key={visit.id}>
                  <td>{new Date(visit.timestamp).toLocaleString()}</td>
                  <td>{visit.ipAddress}</td>
                  <td>{visit.browser}</td>
                  <td>{visit.deviceType}</td>
                </tr>
              ))}
              {visits.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center">No visits recorded yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        .analytics-header { margin-bottom: 2.5rem; }
        .back-link { display: flex; align-items: center; gap: 8px; color: var(--text-muted); margin-bottom: 1rem; }
        .back-link:hover { color: white; }
        .text-primary { color: var(--primary); }

        .stats-grid { 
          display: grid; 
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); 
          gap: 1.5rem; 
          margin-bottom: 3rem; 
        }
        .stat-card { text-align: center; }
        .stat-icon { margin-bottom: 1rem; display: flex; justify-content: center; }
        .stat-val { font-size: 1.5rem; font-weight: 800; margin-bottom: 0.25rem; }
        .stat-label { color: var(--text-muted); font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px; }

        .chart-section { margin-bottom: 3rem; }
        .chart-section h3 { margin-bottom: 1.5rem; }
        .no-data { height: 300px; display: flex; justify-content: center; align-items: center; color: var(--text-muted); }

        .history-section h3 { margin-bottom: 1.5rem; }
        .history-table-container { overflow-x: auto; }
        .history-table { width: 100%; border-collapse: collapse; }
        .history-table th { text-align: left; padding: 1rem; color: var(--text-muted); border-bottom: 1px solid var(--glass-border); }
        .history-table td { padding: 1rem; border-bottom: 1px solid var(--glass-border); font-size: 0.95rem; }
        .history-table tr:last-child td { border-bottom: none; }
        .text-center { text-align: center; padding: 2rem !important; color: var(--text-muted); }
      `}</style>
    </div>
  );
};

export default Analytics;
