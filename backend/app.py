from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, confusion_matrix, precision_score, recall_score, f1_score
import re
import requests
from datetime import datetime
import json
import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

app = Flask(__name__)
CORS(app)

# Global variables for model and vectorizer
vectorizer = None
model = None
model_metrics = {}
news_history = []

# Load or train model
def initialize_model():
    global vectorizer, model, model_metrics
    
    # Sample training data (in production, use a larger dataset)
    fake_news_samples = [
        "Breaking: Aliens landed in New York City yesterday shocking everyone",
        "Scientists discover cure for all diseases using this one weird trick",
        "Celebrity dies in horrible accident that will shock you",
        "Government hiding secret about water that they don't want you to know",
        "Miracle weight loss pill melts fat overnight without exercise",
        "Billionaire reveals secret to getting rich in 30 days guaranteed",
        "Shocking truth about vaccines that doctors won't tell you",
        "Planet to collide with earth next week says anonymous source",
        "Free money available for everyone who clicks this link now",
        "Conspiracy theory confirmed: moon landing was completely fake"
    ]
    
    true_news_samples = [
        "The government announced new infrastructure bill passed by senate today",
        "Stock market closes with gains amid positive economic indicators",
        "Local community organizes charity event for homeless shelter support",
        "Scientists publish peer-reviewed study on climate change effects",
        "International summit discusses global trade agreements and partnerships",
        "University research team makes breakthrough in renewable energy technology",
        "Health officials recommend annual checkups and preventive care measures",
        "City council approves budget for public transportation improvements",
        "Weather forecast predicts moderate rainfall across the region tomorrow",
        "Technology company reports quarterly earnings meeting analyst expectations"
    ]
    
    
    X = fake_news_samples + true_news_samples
    y = [0] * len(fake_news_samples) + [1] * len(true_news_samples)
    
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    
    vectorizer = TfidfVectorizer(max_features=1000, stop_words='english')
    X_train_vec = vectorizer.fit_transform(X_train)
    X_test_vec = vectorizer.transform(X_test)
    
    model = MultinomialNB()
    model.fit(X_train_vec, y_train)
    
   
    y_pred = model.predict(X_test_vec)
    model_metrics = {
        'precision': precision_score(y_test, y_pred, average='weighted'),
        'recall': recall_score(y_test, y_pred, average='weighted'),
        'f1_score': f1_score(y_test, y_pred, average='weighted'),
        'confusion_matrix': confusion_matrix(y_test, y_pred).tolist()
    }

def preprocess_text(text):
    """Clean and preprocess text"""
    text = text.lower()
    text = re.sub(r'[^a-zA-Z0-9\s]', '', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text

def get_important_keywords(text, prediction):
    """Extract keywords that contributed to the prediction"""
    if vectorizer is None:
        return []
    
    processed_text = preprocess_text(text)
    text_vec = vectorizer.transform([processed_text])
    feature_names = vectorizer.get_feature_names_out()
    
   
    tfidf_scores = text_vec.toarray()[0]
    word_scores = list(zip(feature_names, tfidf_scores))
    word_scores = sorted(word_scores, key=lambda x: x[1], reverse=True)
    
   
    keywords = [word for word, score in word_scores if score > 0][:10]
    return keywords

def fetch_related_news(topic):
    """Fetch verified news related to the topic"""
    try:
        
        API_KEY = os.environ.get('NEWS_API_KEY', 'demo')  
        
        
        keywords = ' '.join(topic.split()[:5])
        
        url = f'https://newsapi.org/v2/everything?q={keywords}&sortBy=publishedAt&language=en&apiKey={API_KEY}'
        
        response = requests.get(url, timeout=5)
        
        if response.status_code == 200:
            data = response.json()
            if data.get('articles') and len(data['articles']) > 0:
                article = data['articles'][0]
                return {
                    'title': article.get('title', 'No title'),
                    'source': article.get('source', {}).get('name', 'Unknown source'),
                    'url': article.get('url', '#'),
                    'description': article.get('description', 'No description available')
                }
        
       
        return {
            'title': 'Unable to fetch verified news at this time',
            'source': 'News API',
            'url': 'https://news.google.com',
            'description': 'Please visit trusted news sources for verification'
        }
    except Exception as e:
        return {
            'title': 'Error fetching news',
            'source': 'System',
            'url': '#',
            'description': str(e)
        }

def send_email_alert(news_text, confidence):
    """Send email alert for fake news detection"""
    try:
        
        sender_email = os.environ.get('SENDER_EMAIL', '')
        sender_password = os.environ.get('SENDER_PASSWORD', '')
        receiver_email = os.environ.get('RECEIVER_EMAIL', '')
        
        if not all([sender_email, sender_password, receiver_email]):
            return False
        
        message = MIMEMultipart()
        message['From'] = sender_email
        message['To'] = receiver_email
        message['Subject'] = f'🚨 Fake News Detected ({confidence}% confidence)'
        
        body = f"""
        A fake news article has been detected:
        
        Content: {news_text[:200]}...
        
        Confidence: {confidence}%
        Detected at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}
        
        Please review and take appropriate action.
        """
        
        message.attach(MIMEText(body, 'plain'))
        
        # Send email
        with smtplib.SMTP('smtp.gmail.com', 587) as server:
            server.starttls()
            server.login(sender_email, sender_password)
            server.send_message(message)
        
        return True
    except Exception as e:
        print(f"Email error: {e}")
        return False

@app.route('/api/predict', methods=['POST'])
def predict():
    """Predict if news is fake or real"""
    try:
        data = request.json
        news_text = data.get('text', '')
        
        if not news_text:
            return jsonify({'error': 'No text provided'}), 400
        
        # Preprocess and predict
        processed_text = preprocess_text(news_text)
        text_vec = vectorizer.transform([processed_text])
        
        prediction = model.predict(text_vec)[0]
        probability = model.predict_proba(text_vec)[0]
        
        is_fake = prediction == 0
        confidence = probability[0] if is_fake else probability[1]
        confidence_percent = round(confidence * 100, 2)
        
        # Get important keywords
        keywords = get_important_keywords(news_text, prediction)
        
        # Fetch related true news if fake
        related_news = None
        if is_fake:
            related_news = fetch_related_news(news_text)
        
        # Save to history
        history_item = {
            'id': len(news_history) + 1,
            'text': news_text[:200] + '...' if len(news_text) > 200 else news_text,
            'prediction': 'Fake' if is_fake else 'True',
            'confidence': confidence_percent,
            'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
            'keywords': keywords[:5]
        }
        news_history.insert(0, history_item)
        
        # Keep only last 50 items
        if len(news_history) > 50:
            news_history.pop()
        
        # Send email alert if fake news detected
        email_sent = False
        if is_fake and confidence_percent > 70:
            email_sent = send_email_alert(news_text, confidence_percent)
        
        return jsonify({
            'prediction': 'fake' if is_fake else 'true',
            'confidence': confidence_percent,
            'keywords': keywords,
            'relatedNews': related_news,
            'emailSent': email_sent
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/metrics', methods=['GET'])
def get_metrics():
    """Get model performance metrics"""
    return jsonify(model_metrics)

@app.route('/api/history', methods=['GET'])
def get_history():
    """Get news checking history"""
    return jsonify(news_history)

@app.route('/api/history', methods=['DELETE'])
def clear_history():
    """Clear news history"""
    global news_history
    news_history = []
    return jsonify({'message': 'History cleared'})

@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({'status': 'healthy', 'model_loaded': model is not None})

if __name__ == '__main__':
    print("Initializing fake news detection model...")
    initialize_model()
    print("Model initialized successfully!")
    print(f"Model metrics: Precision={model_metrics['precision']:.2f}, Recall={model_metrics['recall']:.2f}, F1={model_metrics['f1_score']:.2f}")
    app.run(debug=True, port=5000)
