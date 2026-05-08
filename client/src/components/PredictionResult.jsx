import { AlertCircle, CheckCircle, Tag, ExternalLink, Mail } from 'lucide-react';

function PredictionResult({ result }) {
  const isFake = result.prediction === 'fake';
  const confidenceColor = result.confidence >= 80 ? 'high' : result.confidence >= 60 ? 'medium' : 'low';

  return (
    <div className="prediction-result">
      {/* Main Result */}
      <div className={`result-card ${isFake ? 'fake' : 'true'}`}>
        <div className="result-header">
          {isFake ? (
            <AlertCircle size={48} />
          ) : (
            <CheckCircle size={48} />
          )}
          <div className="result-text">
            <h2>{isFake ? 'FAKE NEWS DETECTED' : 'TRUE NEWS'}</h2>
            <p className="confidence">
              Confidence: <span className={confidenceColor}>{result.confidence}%</span>
            </p>
          </div>
        </div>

        {result.emailSent && (
          <div className="email-alert">
            <Mail size={16} />
            <span>Email alert sent successfully</span>
          </div>
        )}
      </div>

      {/* Keywords Section */}
      {result.keywords && result.keywords.length > 0 && (
        <div className="keywords-section">
          <div className="section-header">
            <Tag size={20} />
            <h3>Key Indicators</h3>
          </div>
          <div className="keywords-grid">
            {result.keywords.map((keyword, index) => (
              <span key={index} className="keyword-badge">
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Related True News */}
      {isFake && result.relatedNews && (
        <div className="related-news-section">
          <div className="section-header">
            <CheckCircle size={20} />
            <h3>Verified News on Similar Topic</h3>
          </div>
          <div className="news-card">
            <h4>{result.relatedNews.title}</h4>
            <p className="news-source">Source: {result.relatedNews.source}</p>
            {result.relatedNews.description && (
              <p className="news-description">{result.relatedNews.description}</p>
            )}
            {result.relatedNews.url && result.relatedNews.url !== '#' && (
              <a 
                href={result.relatedNews.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="news-link"
              >
                Read Full Article <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default PredictionResult;
