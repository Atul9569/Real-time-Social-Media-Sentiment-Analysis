import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from tensorflow.keras.preprocessing.text import Tokenizer
from tensorflow.keras.utils import to_categorical
from model import SentimentLSTM
from preprocessor import TextPreprocessor
import requests
import io

class ModelTrainer:
    def __init__(self):
        self.preprocessor = TextPreprocessor()
        self.model = SentimentLSTM()
        
    def load_sentiment140_dataset(self):
        """Load and prepare the Sentiment140 dataset"""
        # This is a simplified version - in production, you would load from actual dataset files
        # For demo purposes, creating sample data that represents the structure
        sample_data = [
            ("I love this product! It's amazing!", 'positive'),
            ("This is the worst thing ever", 'negative'),
            ("It's okay, nothing special", 'neutral'),
            ("Absolutely fantastic experience!", 'positive'),
            ("Terrible service, very disappointed", 'negative'),
            ("The product is decent", 'neutral'),
            ("Outstanding quality and fast delivery!", 'positive'),
            ("Poor quality, don't recommend", 'negative'),
            ("Average product, meets expectations", 'neutral'),
            ("Incredible value for money!", 'positive'),
        ]
        
        # In a real implementation, you would load from CSV files:
        # df = pd.read_csv('sentiment140.csv', encoding='latin-1', header=None)
        # df.columns = ['sentiment', 'id', 'date', 'query', 'user', 'text']
        
        texts, sentiments = zip(*sample_data)
        return list(texts), list(sentiments)
    
    def prepare_data(self, texts, sentiments):
        """Prepare data for training"""
        # Preprocess texts
        processed_texts = self.preprocessor.preprocess_batch(texts)
        
        # Create tokenizer
        tokenizer = Tokenizer(num_words=self.model.vocab_size, oov_token='<OOV>')
        tokenizer.fit_on_texts(processed_texts)
        self.model.tokenizer = tokenizer
        
        # Convert texts to sequences
        sequences = tokenizer.texts_to_sequences(processed_texts)
        
        # Pad sequences
        from tensorflow.keras.preprocessing.sequence import pad_sequences
        X = pad_sequences(sequences, maxlen=self.model.max_length)
        
        # Convert sentiments to categorical
        sentiment_map = {'negative': 0, 'neutral': 1, 'positive': 2}
        y_numeric = [sentiment_map[sentiment] for sentiment in sentiments]
        y = to_categorical(y_numeric, num_classes=3)
        
        return X, y
    
    def train_model(self, epochs=50, batch_size=32, validation_split=0.2):
        """Train the sentiment analysis model"""
        print("Loading dataset...")
        texts, sentiments = self.load_sentiment140_dataset()
        
        print("Preparing data...")
        X, y = self.prepare_data(texts, sentiments)
        
        print("Building model...")
        self.model.build_model()
        
        print("Training model...")
        history = self.model.model.fit(
            X, y,
            batch_size=batch_size,
            epochs=epochs,
            validation_split=validation_split,
            verbose=1
        )
        
        print("Training completed!")
        return history
    
    def save_trained_model(self):
        """Save the trained model"""
        self.model.save_model('server/ml/sentiment_model.h5', 'server/ml/tokenizer.pkl')
        print("Model saved successfully!")

def main():
    """Main training function"""
    trainer = ModelTrainer()
    
    # Train the model
    history = trainer.train_model(epochs=10)  # Reduced epochs for demo
    
    # Save the model
    trainer.save_trained_model()
    
    # Test the model
    test_texts = [
        "I love this product!",
        "This is terrible",
        "It's okay"
    ]
    
    results = trainer.model.predict(test_texts)
    for text, result in zip(test_texts, results):
        print(f"Text: {text}")
        print(f"Sentiment: {result['sentiment']} (confidence: {result['confidence']:.2f})")
        print()

if __name__ == "__main__":
    main()
