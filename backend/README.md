# Fake News Detection Backend

This is the backend API for the Fake News Detection system built with Flask and scikit-learn.

## Features

- 🤖 Machine Learning model for fake news classification
- 📊 Performance metrics (Precision, Recall, F1-Score, Confusion Matrix)
- 🔍 Keyword extraction for fake news indicators
- 🌐 Real-time news fetching from verified sources
- 📧 Email alerts for fake news detection
- 🧾 News history tracking

## Setup

1. Install Python 3.8 or higher

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Configure environment variables:
```bash
cp .env.example .env
# Edit .env with your API keys
```

4. Run the server:
```bash
python app.py
```

The server will start on `http://localhost:5000`

## API Endpoints

- `POST /api/predict` - Predict if news is fake or real
- `GET /api/metrics` - Get model performance metrics
- `GET /api/history` - Get news checking history
- `DELETE /api/history` - Clear history
- `GET /api/health` - Health check

## Environment Variables

- `NEWS_API_KEY` - API key from newsapi.org (required for true news finder)
- `SENDER_EMAIL` - Email for sending alerts (optional)
- `SENDER_PASSWORD` - Email app password (optional)
- `RECEIVER_EMAIL` - Email to receive alerts (optional)

## Note

The current model uses a small training dataset for demonstration. For production use, train with a larger dataset like LIAR or ISOT Fake News Dataset.
