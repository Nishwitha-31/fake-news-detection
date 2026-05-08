import { Newspaper, RotateCcw, Loader } from 'lucide-react';

function NewsInput({ newsText, setNewsText, onCheck, onReset, loading }) {
  return (
    <div className="news-input-section">
      <div className="input-header">
        <Newspaper size={24} />
        <h2>Enter News to Verify</h2>
      </div>
      
      <textarea
        className="news-textarea"
        placeholder="Paste news article text or enter a news headline here...&#10;&#10;Example: 'Scientists discover cure for all diseases using this one weird trick' or paste a full article"
        value={newsText}
        onChange={(e) => setNewsText(e.target.value)}
        rows={8}
        disabled={loading}
      />

      <div className="input-actions">
        <button 
          className="btn btn-primary"
          onClick={onCheck}
          disabled={loading || !newsText.trim()}
        >
          {loading ? (
            <>
              <Loader className="spin" size={20} />
              Analyzing...
            </>
          ) : (
            <>
              <Newspaper size={20} />
              Check News
            </>
          )}
        </button>

        <button 
          className="btn btn-secondary"
          onClick={onReset}
          disabled={loading}
        >
          <RotateCcw size={20} />
          Reset
        </button>
      </div>
    </div>
  );
}

export default NewsInput;
