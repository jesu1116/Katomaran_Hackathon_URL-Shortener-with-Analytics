import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Link2, Scissors, Zap, Shield, BarChart3, ArrowRight } from 'lucide-react';

const Home = ({ user }) => {
  const [url, setUrl] = useState('');

  return (
    <div className="home-page fade-in">
      <section className="hero">
        <h1>
          Shorten Your <span className="gradient-text">Links</span>,<br />
          Expand Your <span className="gradient-text">Reach</span>
        </h1>
        <p>
          Create short, memorable links and track their performance in real-time. 
          The ultimate URL shortener with powerful analytics.
        </p>

        <div className="shorten-demo glass-card">
          <div className="input-group">
            <input 
              type="text" 
              placeholder="Paste your long URL here..." 
              className="input-field"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
            <Link to={user ? "/dashboard" : "/login"} className="btn-primary demo-btn">
              {user ? "Go to Dashboard" : "Get Started"}
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="feature-card glass-card">
          <Zap className="feature-icon" color="#6366f1" />
          <h3>Fast & Reliable</h3>
          <p>Instant redirection with 99.9% uptime. Your links are always ready.</p>
        </div>
        <div className="feature-card glass-card">
          <BarChart3 className="feature-icon" color="#a855f7" />
          <h3>Detailed Analytics</h3>
          <p>Track clicks, devices, and browsers. Understand your audience.</p>
        </div>
        <div className="feature-card glass-card">
          <Shield className="feature-icon" color="#10b981" />
          <h3>Secure Links</h3>
          <p>All links are encrypted and protected from malicious activities.</p>
        </div>
      </section>
      
      <style>{`
        .shorten-demo {
          max-width: 800px;
          margin: 0 auto;
          margin-bottom: 5rem;
        }
        .input-group {
          display: flex;
          gap: 1rem;
        }
        .demo-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          white-space: nowrap;
        }
        .features {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-top: 4rem;
        }
        .feature-icon {
          margin-bottom: 1.5rem;
          width: 48px;
          height: 48px;
        }
        .feature-card h3 {
          margin-bottom: 1rem;
          font-size: 1.5rem;
        }
        .feature-card p {
          color: var(--text-muted);
          line-height: 1.6;
        }
      `}</style>
    </div>
  );
};

export default Home;
