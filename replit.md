# Overview

SentimentScope is a real-time social media sentiment analysis system that combines machine learning with modern web technologies. The application analyzes text sentiment using enhanced LSTM deep learning models with contextual understanding, negation handling, and emotional intelligence. It provides interactive dashboards with animations and real-time visualizations for sentiment trends across social media platforms. Built as a full-stack TypeScript application, it features a React frontend with shadcn/ui components, framer-motion animations, and an Express.js backend with comprehensive ML integration.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite for development and building
- **UI Library**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **Animations**: Framer Motion for smooth page transitions, interactive elements, and micro-interactions
- **State Management**: TanStack Query (React Query) for server state and data fetching
- **Routing**: Wouter for lightweight client-side routing
- **Theme System**: Custom dark/light theme provider with localStorage persistence
- **Charts**: Chart.js with react-chartjs-2 for sentiment visualization dashboards
- **Interactive Features**: Live statistics with animated counters, interactive demos, and hover effects

## Backend Architecture
- **Framework**: Express.js with TypeScript in ESM module format
- **API Design**: RESTful endpoints for sentiment analysis, tweet fetching, and statistics
- **Data Storage**: In-memory storage implementation (MemStorage) with interface for future database integration
- **ML Integration**: Python services for LSTM-based sentiment analysis with fallback to rule-based classification
- **Text Processing**: NLTK integration for text preprocessing, tokenization, and cleaning

## Database Design
- **ORM**: Drizzle ORM configured for PostgreSQL with schema-first approach
- **Schema**: Separate tables for tweets and sentiment analyses with UUID primary keys
- **Migrations**: Drizzle Kit for database migrations and schema management
- **Connection**: Neon Database serverless PostgreSQL integration

## Machine Learning Pipeline
- **Model Architecture**: Enhanced LSTM-based neural networks with contextual understanding
- **Text Processing**: Advanced preprocessing with negation handling, intensifier recognition, and emotional context analysis
- **Training Data**: Expanded datasets including Sentiment140, Stanford NLP, and VADER lexicon for improved accuracy
- **Enhanced Features**: Contextual sentiment analysis with support for sarcasm detection, emotional intensifiers, and local negation
- **Fallback System**: Sophisticated rule-based sentiment analysis with 150+ emotion words and context-aware scoring
- **Real-time Analysis**: Optimized batch processing with confidence scoring and trend analysis

## Development Workflow
- **Build System**: Vite for frontend development with hot module replacement
- **TypeScript Configuration**: Shared types between frontend and backend using path mapping
- **Development Server**: Express server with Vite middleware integration for full-stack development
- **Code Structure**: Monorepo structure with client/, server/, and shared/ directories

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL database with connection pooling
- **Connect PG Simple**: PostgreSQL session store for Express sessions

## Machine Learning Stack
- **TensorFlow/Keras**: Deep learning framework for LSTM model training and inference
- **NLTK**: Natural language processing toolkit for text preprocessing
- **NumPy/Pandas**: Data manipulation and numerical computing libraries
- **Scikit-learn**: Machine learning utilities for model evaluation and preprocessing

## Social Media APIs
- **Twitter API v2**: Real-time tweet fetching and search capabilities (with mock implementation for development)
- **Bearer Token Authentication**: OAuth-style authentication for Twitter API access

## UI and Styling
- **Radix UI**: Headless component library for accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide Icons**: Comprehensive icon library for React components
- **Inter Font**: Primary typography via Google Fonts CDN

## Development Tools
- **Replit Integration**: Development environment support with cartographer plugin and error overlay
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer plugins