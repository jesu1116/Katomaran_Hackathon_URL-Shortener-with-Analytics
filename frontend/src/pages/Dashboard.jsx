import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { Plus, Copy, Trash2, ExternalLink, BarChart3, QrCode, Search, RefreshCcw } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

const Dashboard = ({ user }) => {
  const [urls, setUrls] = useState([]);
  const [originalUrl, setOriginalUrl] = useState('');
  const [customAlias, setCustomAlias] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [qrCodeUrl, setQrCodeUrl] = useState(null);

  useEffect(() => {
    fetchUrls();
  }, []);

  const fetchUrls = async () => {
    setLoading(true);
    try {
      const response = await api.get('/api/urls/my-urls');
      setUrls(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleShorten = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!originalUrl) {
      setError('Please provide a URL');
      return;
    }

    try {
      const response = await api.post('/api/urls/shorten', { originalUrl, customAlias });
      setUrls([response.data, ...urls]);
      setOriginalUrl('');
      setCustomAlias('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to shorten URL');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this link?')) return;
    
    try {
      await api.delete(`/api/urls/${id}`);
      setUrls(urls.filter(u => u.id !== id));
    } catch (err) {
      alert('Failed to delete URL');
    }
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getFullShortUrl = (shortCode) => `${window.location.origin.replace('5173', '8080')}/${shortCode}`;

  return (
    <div className="dashboard fade-in">
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back, {user.name}!</p>
        </div>
        <button onClick={fetchUrls} className="refresh-btn">
          <RefreshCcw size={20} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      <div className="shorten-section glass-card">
        <form onSubmit={handleShorten} className="shorten-form">
          <div className="form-row">
            <div className="input-group flex-3">
              <input 
                type="url" 
                placeholder="Enter long URL (e.g. https://google.com)" 
                className="input-field"
                value={originalUrl}
                onChange={(e) => setOriginalUrl(e.target.value)}
                required
              />
            </div>
            <div className="input-group flex-1">
              <input 
                type="text" 
                placeholder="Custom Alias (Optional)" 
                className="input-field"
                value={customAlias}
                onChange={(e) => setCustomAlias(e.target.value)}
              />
            </div>
            <button type="submit" className="btn-primary shorten-btn">
              <Plus size={20} />
              Shorten
            </button>
          </div>
          {error && <div className="error-text">{error}</div>}
        </form>
      </div>

      <div className="urls-list">
        {urls.length === 0 && !loading ? (
          <div className="empty-state glass-card">
            <Search size={48} color="var(--text-muted)" />
            <h3>No links found</h3>
            <p>Paste a long URL above to create your first short link!</p>
          </div>
        ) : (
          urls.map(url => (
            <div key={url.id} className="url-card glass-card fade-in">
              <div className="url-info">
                <div className="url-header">
                  <h3 className="short-url">{getFullShortUrl(url.shortCode)}</h3>
                  <span className="created-at">{new Date(url.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="original-url">{url.originalUrl}</p>
                <div className="url-stats">
                  <span className="stat-item">
                    <BarChart3 size={16} /> {url.clickCount} Clicks
                  </span>
                </div>
              </div>

              <div className="url-actions">
                <button 
                  onClick={() => copyToClipboard(getFullShortUrl(url.shortCode), url.id)}
                  className={`action-btn ${copiedId === url.id ? 'success' : ''}`}
                  title="Copy to clipboard"
                >
                  <Copy size={18} />
                  {copiedId === url.id ? 'Copied!' : 'Copy'}
                </button>
                <button 
                  onClick={() => setQrCodeUrl(getFullShortUrl(url.shortCode))}
                  className="action-btn"
                  title="QR Code"
                >
                  <QrCode size={18} />
                </button>
                <Link to={`/analytics/${url.shortCode}`} className="action-btn">
                  <BarChart3 size={18} />
                </Link>
                <a href={getFullShortUrl(url.shortCode)} target="_blank" rel="noopener noreferrer" className="action-btn">
                  <ExternalLink size={18} />
                </a>
                <button onClick={() => handleDelete(url.id)} className="action-btn delete" title="Delete">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {qrCodeUrl && (
        <div className="modal-overlay" onClick={() => setQrCodeUrl(null)}>
          <div className="modal-content glass-card" onClick={e => e.stopPropagation()}>
            <h3>QR Code</h3>
            <div className="qr-container">
              <QRCodeSVG value={qrCodeUrl} size={200} bgColor="#fff" fgColor="#000" />
            </div>
            <p className="qr-link">{qrCodeUrl}</p>
            <button onClick={() => setQrCodeUrl(null)} className="btn-primary">Close</button>
          </div>
        </div>
      )}

      <style>{`
        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 2rem;
        }
        .dashboard-header h1 { font-size: 2.5rem; margin-bottom: 0.5rem; }
        .dashboard-header p { color: var(--text-muted); }
        
        .refresh-btn {
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          color: white;
          padding: 0.5rem;
          border-radius: 0.5rem;
        }

        .shorten-section { margin-bottom: 3rem; }
        .shorten-form .form-row { display: flex; gap: 1rem; }
        .flex-3 { flex: 3; }
        .flex-1 { flex: 1; }
        .shorten-btn { display: flex; align-items: center; gap: 8px; }
        .error-text { color: var(--error); margin-top: 1rem; font-size: 0.9rem; }

        .urls-list { display: flex; flex-direction: column; gap: 1.5rem; }
        .url-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 2rem;
        }
        .url-info { flex: 1; min-width: 0; }
        .url-header { display: flex; align-items: center; gap: 1rem; margin-bottom: 0.5rem; }
        .short-url { color: var(--primary); font-size: 1.25rem; font-weight: 700; }
        .created-at { color: var(--text-muted); font-size: 0.8rem; }
        .original-url {
          color: var(--text-muted);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          margin-bottom: 0.75rem;
          max-width: 90%;
        }
        .url-stats { display: flex; gap: 1rem; }
        .stat-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.9rem;
          background: rgba(99, 102, 241, 0.1);
          color: var(--primary);
          padding: 0.25rem 0.75rem;
          border-radius: 1rem;
        }

        .url-actions { display: flex; gap: 0.75rem; }
        .action-btn {
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          color: white;
          padding: 0.6rem;
          border-radius: 0.5rem;
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.9rem;
        }
        .action-btn:hover { background: rgba(255, 255, 255, 0.15); border-color: white; }
        .action-btn.success { background: var(--success); border-color: var(--success); }
        .action-btn.delete:hover { background: var(--error); border-color: var(--error); }

        .empty-state { text-align: center; padding: 4rem 0; }
        .empty-state h3 { margin: 1rem 0 0.5rem; font-size: 1.5rem; }
        .empty-state p { color: var(--text-muted); }

        .modal-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }
        .modal-content {
          text-align: center;
          max-width: 400px;
          width: 90%;
        }
        .qr-container {
          background: white;
          padding: 1rem;
          border-radius: 0.5rem;
          margin: 1.5rem 0;
          display: flex;
          justify-content: center;
        }
        .qr-link { color: var(--text-muted); margin-bottom: 1.5rem; font-size: 0.8rem; word-break: break-all; }
      `}</style>
    </div>
  );
};

export default Dashboard;
