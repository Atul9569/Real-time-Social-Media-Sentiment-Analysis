# 🚀 SentimentStream: Real-Time Social Media Sentiment Analysis

A full-stack AI/ML-powered web application for real-time sentiment analysis of social media posts using deep learning (LSTM), NLP, and interactive visualizations.



## 📂 Project Structure

```

SentimentStream/
├── backend/               # Python backend (Flask or FastAPI)
│   ├── app.py             # Main API application
│   ├── model/             # Trained LSTM model (.h5)
│   ├── utils/             # Preprocessing and helpers
│   ├── data/              # Datasets used for training
│   └── requirements.txt   # Python dependencies
│
├── frontend/              # React-based frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
└── README.md              # Project documentation (this file)

````

---

## 🧠 Description

**SentimentStream** uses an LSTM-based deep learning model to perform real-time sentiment classification (positive, negative, neutral) on Twitter data. It features:

- Real-time tweet fetching via Twitter API
- NLP preprocessing pipeline
- Trained LSTM model using TensorFlow/Keras
- REST API (Flask or FastAPI)
- Interactive React dashboard with charts and live data
- Modular, production-ready folder structure

---

## 🌐 Frontend Overview (React)

- Built with React (`frontend/`)
- Uses Axios to communicate with backend API
- Displays:
  - Real-time tweet feed with sentiment tags
  - Pie/bar chart for sentiment breakdown
  - Input box for analyzing custom text
  - Filters by time/keyword
- Uses Chart.js / Recharts and Tailwind CSS or Material UI

---

## 🧪 Backend Overview (Python)

- Located in `backend/`
- Built with Flask or FastAPI
- Key Endpoints:
  - `POST /predict`: Get sentiment from custom text
  - `GET /tweets`: Get live tweets with sentiment
  - `GET /stats`: Get sentiment distribution stats
- Uses:
  - TensorFlow/Keras (LSTM)
  - Text preprocessing with NLTK or spaCy
  - Twitter API via Tweepy

---

## 📊 Model Details

- Model: Long Short-Term Memory (LSTM)
- Framework: TensorFlow/Keras
- Input: Cleaned and tokenized tweet text
- Output: Sentiment class (positive, negative, neutral)
- Trained using:
  - Sentiment140 Dataset
  - Airline Twitter Sentiment
  - Custom merged datasets

---

## ⚙️ How to Run the Project

### 1. Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
python app.py
````

Make sure your `.h5` model file is available in `/model/`, and you’ve set up your Twitter API keys.

### 2. Frontend Setup

```bash
cd frontend
npm install
npm start
```

This will start the React development server and automatically open the app in your browser.

---

## 📡 API Routes

| Method | Endpoint   | Description                      |
| ------ | ---------- | -------------------------------- |
| POST   | `/predict` | Returns sentiment for input text |
| GET    | `/tweets`  | Returns live tweets + sentiments |
| GET    | `/stats`   | Returns sentiment distribution   |

---

## 📁 Datasets Used

* [Sentiment140](https://www.kaggle.com/kazanova/sentiment140)
* [Twitter US Airline Sentiment](https://www.kaggle.com/crowdflower/twitter-airline-sentiment)
* Optional: Reddit/YouTube comments dataset

---

## 🛡️ .gitignore (Recommended)

Create a `.gitignore` file in your root folder and paste the following:

```
# Python
__pycache__/
*.pyc
*.h5
.env

# Node
node_modules/
build/

# OS
.DS_Store
Thumbs.db
```

---

## 🙌 Acknowledgements

* Twitter API (via Tweepy)
* TensorFlow / Keras
* React + Chart.js / Recharts
* Datasets via Kaggle

---

## 👤 Author

**Manmohan Mishra**




```

---

✅ **You're ready to go!**
Just copy the above and save it as a file called `README.md` in your project's root directory (`SentimentStream/`), and it'll display perfectly on GitHub. Let me know if you want help generating `requirements.txt` or a starter `.gitignore`.
```
