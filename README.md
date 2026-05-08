# 🛡️ Fake News Detection System

An AI-powered fake news detection system with a beautiful, modern UI built with React and Flask.

## ✨ Key Features

### 📰 News Input Box
- Enter news text or paste a link
- Large text area for full articles
- Real-time character limit validation

### 🤖 AI Prediction Engine
- Machine Learning model using Naive Bayes classifier
- TF-IDF vectorization for text analysis
- Classifies news as True or Fake with probability scores

### 📊 Confidence Score
- Displays accuracy percentage (e.g., "Fake News – 92% confidence")
- Color-coded confidence levels:
  - High (80%+): Yellow/Gold
  - Medium (60-79%): Orange
  - Low (<60%): Red

### 🔍 Keyword Highlighting
- Shows words contributing to fake prediction
- Highlights top 10 most significant keywords
- Beautiful badge-style display

### 🌐 True News Finder
- Automatically fetches latest authentic news on the same topic when fake news is detected
- Displays:
  - Article title
  - Source name
  - URL of verified news
  - Description
- Example: "The given news appears to be FAKE (93%). Here's the verified true news from BBC: 'Government denies reports of smartphone ban – BBC News'"

### 📈 Performance Dashboard
- Real-time model metrics:
  - Precision score
  - Recall score
  - F1-score
- Interactive bar chart visualization
- Confusion matrix with:
  - True Positives (correctly identified fake news)
  - True Negatives (correctly identified true news)
  - False Positives
  - False Negatives

### 🧾 News History
- Stores all previously checked news with timestamps
- Shows:
  - News snippet
  - Prediction result
  - Confidence score
  - Key indicators
  - Timestamp
- Clear history functionality
- Maintains last 50 checks

### 📬 Email Alert (Optional)
- Sends notification when fake news is detected
- Triggers for confidence > 70%
- Configurable via environment variables

## 🚀 Installation & Setup

### Prerequisites
- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install Python dependencies:
```bash
pip install -r requirements.txt
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your credentials:
- `NEWS_API_KEY`: Get a free API key from [NewsAPI.org](https://newsapi.org/)
- `SENDER_EMAIL`: Your Gmail address (optional, for email alerts)
- `SENDER_PASSWORD`: Gmail App Password (optional)
- `RECEIVER_EMAIL`: Email to receive alerts (optional)

4. Start the Flask server:
```bash
python app.py
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## 📖 Usage

1. **Start both servers** (backend and frontend)
2. **Open your browser** to `http://localhost:5173`
3. **Enter news text** in the text area or paste an article
4. **Click "Check News"** to analyze
5. **View results**:
   - Fake/True classification
   - Confidence percentage
   - Key indicators
   - Related verified news (if fake)
6. **Explore tabs**:
   - **Check News**: Main analysis interface
   - **Performance**: View model metrics and confusion matrix
   - **History**: See all previously checked articles

## 🎨 UI Features

- **Modern Dark Theme**: Beautiful gradient backgrounds
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Smooth Animations**: Engaging slide-in and hover effects
- **Icon Integration**: Using Lucide React icons
- **Interactive Charts**: Powered by Recharts
- **Color-Coded Results**: Visual feedback for fake/true news
- **Loading States**: Clear feedback during processing

## 🧪 Technical Stack

### Backend
- **Flask**: Python web framework
- **scikit-learn**: Machine Learning library
- **TF-IDF Vectorizer**: Text feature extraction
- **Naive Bayes**: Classification algorithm
- **NewsAPI**: Real-time news fetching
- **SMTP**: Email notifications

### Frontend
- **React 19**: UI framework
- **Vite**: Build tool
- **Axios**: HTTP client
- **Lucide React**: Icon library
- **Recharts**: Data visualization
- **CSS3**: Modern styling with gradients and animations

## 📊 Model Information

The current implementation uses a **Multinomial Naive Bayes** classifier with:
- TF-IDF vectorization (max 1000 features)
- English stop words removed
- 80/20 train-test split

**Note**: The model uses a small demonstration dataset. For production use, train with larger datasets like:
- LIAR dataset
- ISOT Fake News Dataset
- Kaggle Fake News datasets

## 🔒 Security Notes

- Never commit `.env` files with real credentials
- Use Gmail App Passwords (not regular passwords)
- Keep your News API key private
- Backend CORS is configured for development (adjust for production)

## 🛠️ API Endpoints

### `POST /api/predict`
Analyze news text for fake content.

**Request Body:**
```json
{
  "text": "News article text here..."
}
```

**Response:**
```json
{
  "prediction": "fake",
  "confidence": 92.5,
  "keywords": ["shocking", "weird", "trick", "secret"],
  "relatedNews": {
    "title": "Actual verified news title",
    "source": "BBC News",
    "url": "https://...",
    "description": "Article description"
  },
  "emailSent": true
}
```

### `GET /api/metrics`
Get model performance metrics.

### `GET /api/history`
Get news checking history.

### `DELETE /api/history`
Clear history.

### `GET /api/health`
Health check endpoint.

## 🎯 Future Enhancements

- [ ] Deep Learning models (BERT, RoBERTa)
- [ ] Multi-language support
- [ ] URL scraping for direct link analysis
- [ ] User authentication system
- [ ] Save favorite analyses
- [ ] Export history to CSV/PDF
- [ ] Real-time collaboration
- [ ] Browser extension
- [ ] Mobile app

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or support, please open an issue on the repository.

---

**Built with ❤️ using AI, Machine Learning, and Modern Web Technologies**
