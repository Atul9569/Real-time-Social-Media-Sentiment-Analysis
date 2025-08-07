import os
import sys
import subprocess
import importlib.util

class SentimentService:
    def __init__(self):
        self.model = None
        self.is_initialized = False
    
    async def initialize(self):
        """Initialize the sentiment analysis service"""
        try:
            # Check if required Python packages are installed
            self._install_requirements()
            
            # Import the model after ensuring dependencies are installed
            sys.path.append(os.path.join(os.path.dirname(__file__), '..', 'ml'))
            from model import SentimentLSTM
            
            self.model = SentimentLSTM()
            
            # Try to load existing model, if not available, create a simple rule-based classifier
            model_path = os.path.join(os.path.dirname(__file__), '..', 'ml', 'sentiment_model.h5')
            tokenizer_path = os.path.join(os.path.dirname(__file__), '..', 'ml', 'tokenizer.pkl')
            
            if os.path.exists(model_path) and os.path.exists(tokenizer_path):
                self.model.load_model(model_path, tokenizer_path)
                print("Loaded pre-trained LSTM model")
            else:
                print("Pre-trained model not found, using rule-based sentiment analysis")
                self.model = None  # Fall back to rule-based
            
            self.is_initialized = True
            
        except Exception as e:
            print(f"Error initializing sentiment service: {e}")
            print("Falling back to rule-based sentiment analysis")
            self.model = None
            self.is_initialized = True
    
    def _install_requirements(self):
        """Install required Python packages"""
        required_packages = [
            'tensorflow',
            'numpy',
            'nltk',
            'scikit-learn',
            'pandas'
        ]
        
        for package in required_packages:
            try:
                importlib.import_module(package)
            except ImportError:
                print(f"Installing {package}...")
                subprocess.check_call([sys.executable, "-m", "pip", "install", package])
    
    def _rule_based_sentiment(self, text):
        """Simple rule-based sentiment analysis as fallback"""
        text = text.lower()
        
        positive_words = [
            'love', 'amazing', 'great', 'excellent', 'fantastic', 'awesome', 'wonderful',
            'brilliant', 'outstanding', 'superb', 'good', 'nice', 'happy', 'excited',
            'perfect', 'best', 'incredible', 'impressive', 'beautiful', 'satisfied'
        ]
        
        negative_words = [
            'hate', 'terrible', 'awful', 'horrible', 'bad', 'worst', 'disappointing',
            'frustrated', 'angry', 'sad', 'poor', 'useless', 'annoying', 'disgusting',
            'pathetic', 'ridiculous', 'stupid', 'waste', 'fail', 'broken'
        ]
        
        positive_score = sum(1 for word in positive_words if word in text)
        negative_score = sum(1 for word in negative_words if word in text)
        
        if positive_score > negative_score:
            confidence = min(0.6 + (positive_score - negative_score) * 0.1, 0.95)
            return {'sentiment': 'positive', 'confidence': confidence}
        elif negative_score > positive_score:
            confidence = min(0.6 + (negative_score - positive_score) * 0.1, 0.95)
            return {'sentiment': 'negative', 'confidence': confidence}
        else:
            return {'sentiment': 'neutral', 'confidence': 0.5}
    
    async def analyze_sentiment(self, text):
        """Analyze sentiment of given text"""
        if not self.is_initialized:
            await self.initialize()
        
        if not text or not text.strip():
            return {'sentiment': 'neutral', 'confidence': 0.0}
        
        try:
            if self.model is not None:
                # Use LSTM model
                result = self.model.predict(text)
                return {
                    'sentiment': result['sentiment'],
                    'confidence': result['confidence']
                }
            else:
                # Use rule-based fallback
                return self._rule_based_sentiment(text)
                
        except Exception as e:
            print(f"Error in sentiment analysis: {e}")
            # Fallback to rule-based
            return self._rule_based_sentiment(text)
