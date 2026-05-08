import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Newspaper, 
  AlertCircle, 
  CheckCircle, 
  Search, 
  Clock, 
  TrendingUp, 
  Mail,
  Trash2,
  BarChart3,
  ExternalLink,
  Shield,
  Tag
} from 'lucide-react';
import './App.css';
import NewsInput from './components/NewsInput';
import PredictionResult from './components/PredictionResult';
import PerformanceDashboard from './components/PerformanceDashboard';
import NewsHistory from './components/NewsHistory';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [newsText, setNewsText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState('check'); // check, dashboard, history
  const [error, setError] = useState(null);

  // Fetch metrics on component mount
  useEffect(() => {
    fetchMetrics();
    fetchHistory();
  }, []);

  const fetchMetrics = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/metrics`);
      setMetrics(response.data);
    } catch (err) {
      console.error('Error fetching metrics:', err);
    }
  };

  const fetchHistory = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/history`);
      setHistory(response.data);
    } catch (err) {
      console.error('Error fetching history:', err);
    }
  };

  const handleCheckNews = async () => {
    if (!newsText.trim()) {
      setError('Please enter some news text to check');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await axios.post(`${API_BASE_URL}/predict`, {
        text: newsText
      });

      setResult(response.data);
      fetchHistory(); // Refresh history
    } catch (err) {
      setError(err.response?.data?.error || 'Error checking news. Make sure the backend is running.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleClearHistory = async () => {
    try {
      await axios.delete(`${API_BASE_URL}/history`);
      setHistory([]);
    } catch (err) {
      console.error('Error clearing history:', err);
    }
  };

  const handleReset = () => {
    setNewsText('');
    setResult(null);
    setError(null);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <Shield size={32} />
            <h1>Fake News Detector</h1>
          </div>
          <p className="tagline">AI-Powered Truth Verification System</p>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="nav-tabs">
        <button 
          className={`tab ${activeTab === 'check' ? 'active' : ''}`}
          onClick={() => setActiveTab('check')}
        >
          <Search size={20} />
          Check News
        </button>
        <button 
          className={`tab ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          <BarChart3 size={20} />
          Performance
        </button>
        <button 
          className={`tab ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          <Clock size={20} />
          History
        </button>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {activeTab === 'check' && (
          <div className="check-section">
            <NewsInput 
              newsText={newsText}
              setNewsText={setNewsText}
              onCheck={handleCheckNews}
              onReset={handleReset}
              loading={loading}
            />

            {error && (
              <div className="error-message">
                <AlertCircle size={20} />
                <span>{error}</span>
              </div>
            )}

            {result && (
              <PredictionResult result={result} />
            )}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <PerformanceDashboard metrics={metrics} />
        )}

        {activeTab === 'history' && (
          <NewsHistory 
            history={history} 
            onClear={handleClearHistory}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 Fake News Detector | Powered by AI & Machine Learning</p>
      </footer>
    </div>
  );
}

export default App;
