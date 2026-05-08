import { Clock, Trash2, AlertCircle, CheckCircle, Tag } from 'lucide-react';

function NewsHistory({ history, onClear }) {
  if (!history || history.length === 0) {
    return (
      <div className="history-empty">
        <Clock size={48} />
        <h3>No History Yet</h3>
        <p>Check some news articles to see them appear here</p>
      </div>
    );
  }

  return (
    <div className="history-section">
      <div className="history-header">
        <div className="header-left">
          <Clock size={28} />
          <div>
            <h2>News History</h2>
            <p>{history.length} articles checked</p>
          </div>
        </div>
        <button className="btn btn-danger" onClick={onClear}>
          <Trash2 size={18} />
          Clear History
        </button>
      </div>

      <div className="history-list">
        {history.map((item) => (
          <div key={item.id} className={`history-item ${item.prediction.toLowerCase()}`}>
            <div className="item-header">
              <div className="item-icon">
                {item.prediction === 'Fake' ? (
                  <AlertCircle size={24} />
                ) : (
                  <CheckCircle size={24} />
                )}
              </div>
              <div className="item-info">
                <div className="item-status">
                  <span className={`status-badge ${item.prediction.toLowerCase()}`}>
                    {item.prediction}
                  </span>
                  <span className="confidence">{item.confidence}% confidence</span>
                </div>
                <p className="item-text">{item.text}</p>
              </div>
            </div>

            <div className="item-footer">
              <div className="item-keywords">
                <Tag size={14} />
                {item.keywords && item.keywords.length > 0 ? (
                  <div className="keywords-inline">
                    {item.keywords.map((keyword, idx) => (
                      <span key={idx} className="keyword-tag">{keyword}</span>
                    ))}
                  </div>
                ) : (
                  <span className="no-keywords">No keywords</span>
                )}
              </div>
              <span className="item-time">
                <Clock size={14} />
                {item.timestamp}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NewsHistory;
