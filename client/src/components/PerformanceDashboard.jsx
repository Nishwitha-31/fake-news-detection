import { BarChart3, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

function PerformanceDashboard({ metrics }) {
  if (!metrics) {
    return (
      <div className="dashboard-loading">
        <p>Loading performance metrics...</p>
      </div>
    );
  }

  const metricsData = [
    { name: 'Precision', value: (metrics.precision * 100).toFixed(2), color: '#ffffff' },
    { name: 'Recall', value: (metrics.recall * 100).toFixed(2), color: '#cccccc' },
    { name: 'F1-Score', value: (metrics.f1_score * 100).toFixed(2), color: '#888888' }
  ];

  const confusionMatrix = metrics.confusion_matrix || [[0, 0], [0, 0]];

  return (
    <div className="dashboard-section">
      <div className="dashboard-header">
        <BarChart3 size={32} />
        <div>
          <h2>Model Performance Dashboard</h2>
          <p>Real-time accuracy metrics and confusion matrix</p>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="metrics-grid">
        {metricsData.map((metric, index) => (
          <div key={index} className="metric-card" style={{ borderLeftColor: metric.color }}>
            <div className="metric-icon" style={{ color: metric.color }}>
              <TrendingUp size={24} />
            </div>
            <div className="metric-info">
              <h3>{metric.name}</h3>
              <p className="metric-value">{metric.value}%</p>
            </div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="chart-container">
        <h3>Performance Metrics</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={metricsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
            <XAxis dataKey="name" stroke="#888888" />
            <YAxis stroke="#888888" domain={[0, 100]} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#141414', 
                border: '1px solid #2a2a2a',
                borderRadius: '8px',
                color: '#f5f5f5'
              }}
            />
            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
              {metricsData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Confusion Matrix */}
      <div className="confusion-matrix-container">
        <h3>Confusion Matrix</h3>
        <div className="confusion-matrix">
          <div className="matrix-labels">
            <div className="label-vertical">
              <span>Actual</span>
            </div>
            <div className="matrix-grid">
              <div className="matrix-row header">
                <div className="matrix-cell empty"></div>
                <div className="matrix-cell header">Predicted Fake</div>
                <div className="matrix-cell header">Predicted True</div>
              </div>
              <div className="matrix-row">
                <div className="matrix-cell header">Actual Fake</div>
                <div className="matrix-cell value fake">{confusionMatrix[0][0]}</div>
                <div className="matrix-cell value">{confusionMatrix[0][1]}</div>
              </div>
              <div className="matrix-row">
                <div className="matrix-cell header">Actual True</div>
                <div className="matrix-cell value">{confusionMatrix[1][0]}</div>
                <div className="matrix-cell value true">{confusionMatrix[1][1]}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="matrix-legend">
          <div className="legend-item">
            <div className="legend-color fake"></div>
            <span>True Positives (Correctly identified fake news)</span>
          </div>
          <div className="legend-item">
            <div className="legend-color true"></div>
            <span>True Negatives (Correctly identified true news)</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PerformanceDashboard;
