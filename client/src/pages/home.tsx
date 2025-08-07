import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Brain, Zap, PieChart, Rocket, ArrowRight, Star } from "lucide-react";
import { motion } from "framer-motion";
import SentimentAnalyzer from "@/components/sentiment-analyzer";
import { LiveStats, InteractiveDemo } from "@/components/interactive-features";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-blue-100 dark:from-slate-800 dark:to-slate-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/10 bg-grid-16 [mask-image:linear-gradient(0deg,transparent,black)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary dark:text-primary mb-6"
            >
              <Star className="h-4 w-4 mr-2" />
              <span className="text-sm font-medium">AI-Powered • Real-time • 94.8% Accuracy</span>
            </motion.div>

            <motion.h1 
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Real-time Social Media<br />
              <span className="text-primary dark:text-primary bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                Sentiment Analysis
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              Powered by advanced LSTM deep learning models, analyze sentiment across multiple social media platforms in real-time with precision and speed. Enhanced with contextual understanding and emotional intelligence.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link href="/dashboard">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl group"
                  data-testid="button-start-analyzing"
                >
                  <Rocket className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                  Start Analyzing
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-4 rounded-xl font-semibold text-lg border-2 hover:bg-primary/5"
                onClick={() => document.getElementById('try-demo')?.scrollIntoView({ behavior: 'smooth' })}
                data-testid="button-try-demo"
              >
                Try Demo
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Live Stats Section */}
      <section className="py-16 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Real-time Performance
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Live statistics from our sentiment analysis engine
            </p>
          </motion.div>
          
          <LiveStats />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Powerful Features
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Advanced AI-powered sentiment analysis at your fingertips
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: "LSTM Deep Learning",
                description: "Advanced neural networks with contextual understanding, negation handling, and emotional intelligence for precise sentiment detection.",
                color: "green",
                delay: 0.1
              },
              {
                icon: Zap,
                title: "Real-time Analysis",
                description: "Process and analyze social media posts as they happen with live sentiment tracking and instant results.",
                color: "blue",
                delay: 0.2
              },
              {
                icon: PieChart,
                title: "Visual Analytics",
                description: "Interactive charts and dashboards with animated transitions to visualize sentiment trends and patterns.",
                color: "purple",
                delay: 0.3
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: feature.delay }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="group"
              >
                <Card className="text-center hover:shadow-xl transition-all duration-300 border-0 bg-white dark:bg-slate-800" data-testid={`card-${feature.title.toLowerCase().replace(/\s+/g, '-')}-feature`}>
                  <CardContent className="p-8">
                    <motion.div 
                      className={`w-16 h-16 bg-${feature.color}-100 dark:bg-${feature.color}-900 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <feature.icon className={`h-8 w-8 text-${feature.color}-600 dark:text-${feature.color}-400`} />
                    </motion.div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section id="try-demo" className="py-16 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Interactive Demo
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              See our sentiment analysis in action with real examples
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <InteractiveDemo />
          </motion.div>
        </div>
      </section>

      {/* Quick Sentiment Analyzer */}
      <section className="py-16 bg-gray-50 dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Try It Now
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Test our enhanced sentiment analysis with your own text
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <SentimentAnalyzer />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
