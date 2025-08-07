import numpy as np
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense, Embedding, Dropout, SpatialDropout1D
from tensorflow.keras.preprocessing.sequence import pad_sequences
import pickle
import os

class SentimentLSTM:
    def __init__(self, vocab_size=10000, embedding_dim=128, max_length=100):
        self.vocab_size = vocab_size
        self.embedding_dim = embedding_dim
        self.max_length = max_length
        self.model = None
        self.tokenizer = None
        
    def build_model(self):
        """Build the LSTM model architecture"""
        model = Sequential([
            Embedding(self.vocab_size, self.embedding_dim, input_length=self.max_length),
            SpatialDropout1D(0.2),
            LSTM(128, dropout=0.2, recurrent_dropout=0.2, return_sequences=True),
            LSTM(64, dropout=0.2, recurrent_dropout=0.2),
            Dense(32, activation='relu'),
            Dropout(0.5),
            Dense(3, activation='softmax')  # 3 classes: positive, negative, neutral
        ])
        
        model.compile(
            optimizer='adam',
            loss='categorical_crossentropy',
            metrics=['accuracy']
        )
        
        self.model = model
        return model
    
    def preprocess_text(self, texts):
        """Preprocess text for model input"""
        if self.tokenizer is None:
            raise ValueError("Tokenizer not loaded. Please load or train the model first.")
        
        sequences = self.tokenizer.texts_to_sequences(texts)
        return pad_sequences(sequences, maxlen=self.max_length)
    
    def predict(self, texts):
        """Predict sentiment for given texts"""
        if self.model is None:
            raise ValueError("Model not loaded. Please load the model first.")
        
        if isinstance(texts, str):
            texts = [texts]
        
        processed_texts = self.preprocess_text(texts)
        predictions = self.model.predict(processed_texts)
        
        # Convert predictions to sentiment labels
        sentiment_labels = ['negative', 'neutral', 'positive']
        results = []
        
        for pred in predictions:
            sentiment_idx = np.argmax(pred)
            confidence = float(np.max(pred))
            sentiment = sentiment_labels[sentiment_idx]
            results.append({
                'sentiment': sentiment,
                'confidence': confidence,
                'probabilities': {
                    'negative': float(pred[0]),
                    'neutral': float(pred[1]),
                    'positive': float(pred[2])
                }
            })
        
        return results[0] if len(results) == 1 else results
    
    def save_model(self, model_path='sentiment_model.h5', tokenizer_path='tokenizer.pkl'):
        """Save the trained model and tokenizer"""
        if self.model is None:
            raise ValueError("No model to save. Please build and train the model first.")
        
        self.model.save(model_path)
        
        if self.tokenizer is not None:
            with open(tokenizer_path, 'wb') as f:
                pickle.dump(self.tokenizer, f)
    
    def load_model(self, model_path='sentiment_model.h5', tokenizer_path='tokenizer.pkl'):
        """Load a trained model and tokenizer"""
        if os.path.exists(model_path):
            self.model = tf.keras.models.load_model(model_path)
        
        if os.path.exists(tokenizer_path):
            with open(tokenizer_path, 'rb') as f:
                self.tokenizer = pickle.load(f)
    
    def get_model_summary(self):
        """Get model architecture summary"""
        if self.model is None:
            return "No model loaded"
        return self.model.summary()
