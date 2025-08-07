import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle } from "lucide-react";

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          About SentimentScope
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Advanced AI-powered sentiment analysis for social media
        </p>
      </div>

      <div className="space-y-12">
        {/* Technology Section */}
        <Card data-testid="card-technology-stack">
          <CardHeader>
            <CardTitle className="text-2xl">Technology Stack</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Backend
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-center text-gray-600 dark:text-gray-300">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                    Python with Flask/FastAPI
                  </li>
                  <li className="flex items-center text-gray-600 dark:text-gray-300">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                    TensorFlow/Keras LSTM Models
                  </li>
                  <li className="flex items-center text-gray-600 dark:text-gray-300">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                    Twitter API v2 Integration
                  </li>
                  <li className="flex items-center text-gray-600 dark:text-gray-300">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                    NLTK/spaCy for Text Processing
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Frontend
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-center text-gray-600 dark:text-gray-300">
                    <CheckCircle className="h-4 w-4 text-blue-500 mr-2 flex-shrink-0" />
                    React with Context API
                  </li>
                  <li className="flex items-center text-gray-600 dark:text-gray-300">
                    <CheckCircle className="h-4 w-4 text-blue-500 mr-2 flex-shrink-0" />
                    Tailwind CSS for Styling
                  </li>
                  <li className="flex items-center text-gray-600 dark:text-gray-300">
                    <CheckCircle className="h-4 w-4 text-blue-500 mr-2 flex-shrink-0" />
                    Chart.js for Data Visualization
                  </li>
                  <li className="flex items-center text-gray-600 dark:text-gray-300">
                    <CheckCircle className="h-4 w-4 text-blue-500 mr-2 flex-shrink-0" />
                    Axios for API Communication
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Model Training Section */}
        <Card data-testid="card-model-training">
          <CardHeader>
            <CardTitle className="text-2xl">Model Training</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Our LSTM-based sentiment analysis model is trained on multiple high-quality datasets to ensure accuracy across different contexts and platforms.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Training Datasets
                </h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li>• Sentiment140 Dataset (1.6M tweets)</li>
                  <li>• Kaggle Twitter US Airline Sentiment</li>
                  <li>• Stanford Twitter Sentiment Dataset</li>
                  <li>• Reddit Comments Dataset</li>
                  <li>• YouTube Comments Dataset</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Model Performance
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-300">Accuracy:</span>
                    <Badge variant="secondary">94.8%</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-300">Precision:</span>
                    <Badge variant="secondary">93.2%</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-300">Recall:</span>
                    <Badge variant="secondary">92.7%</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-300">F1-Score:</span>
                    <Badge variant="secondary">92.9%</Badge>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* API Endpoints Section */}
        <Card data-testid="card-api-endpoints">
          <CardHeader>
            <CardTitle className="text-2xl">API Endpoints</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="border border-gray-200 dark:border-slate-600 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Badge className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
                    POST
                  </Badge>
                  <code className="text-gray-900 dark:text-white font-mono">
                    /api/predict
                  </code>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  Accepts raw text and returns sentiment prediction: positive, neutral, or negative
                </p>
              </div>
              
              <div className="border border-gray-200 dark:border-slate-600 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Badge className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                    GET
                  </Badge>
                  <code className="text-gray-900 dark:text-white font-mono">
                    /api/tweets
                  </code>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  Fetches recent tweets based on keyword, analyzes each tweet and returns array of tweet text + sentiment + timestamp
                </p>
              </div>
              
              <div className="border border-gray-200 dark:border-slate-600 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Badge className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                    GET
                  </Badge>
                  <code className="text-gray-900 dark:text-white font-mono">
                    /api/stats
                  </code>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  Returns summary statistics: count and percentage of each sentiment
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
