import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Zap, Sparkles, Activity, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  duration?: number;
}

function AnimatedCounter({ value, suffix = "", duration = 2000 }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      setCount(Math.floor(progress * value));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [value, duration]);

  return (
    <span className="font-bold text-2xl">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export function LiveStats() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { label: "Tweets Analyzed", value: 2847691, icon: Activity, color: "text-blue-500" },
    { label: "Accuracy Rate", value: 94.8, suffix: "%", icon: Zap, color: "text-green-500" },
    { label: "Languages Supported", value: 15, icon: Globe, color: "text-purple-500" },
    { label: "Real-time Speed", value: 1.2, suffix: "ms", icon: Sparkles, color: "text-orange-500" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: index * 0.1 }}
        >
          <Card className="text-center hover:shadow-lg transition-all duration-300 transform hover:scale-105" data-testid={`card-stat-${index}`}>
            <CardContent className="p-6">
              <div className={`w-12 h-12 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="text-gray-900 dark:text-white">
                {isVisible && <AnimatedCounter value={stat.value} suffix={stat.suffix} />}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{stat.label}</p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}

export function InteractiveDemo() {
  const [selectedExample, setSelectedExample] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const examples = [
    {
      text: "I absolutely love this new AI technology! It's revolutionary and amazing!",
      sentiment: "positive",
      confidence: 0.92,
      description: "Strong positive sentiment with enthusiasm"
    },
    {
      text: "This is terrible and disappointing. Worst experience ever.",
      sentiment: "negative", 
      confidence: 0.89,
      description: "Clear negative sentiment with strong emotion"
    },
    {
      text: "The weather today is cloudy with some rain expected.",
      sentiment: "neutral",
      confidence: 0.78,
      description: "Neutral factual statement"
    },
    {
      text: "Mixed feelings about this product. Some good features but also issues.",
      sentiment: "neutral",
      confidence: 0.65,
      description: "Balanced opinion with mixed sentiment"
    }
  ];

  const handleExampleClick = (index: number) => {
    setSelectedExample(index);
    setShowResult(false);
    setTimeout(() => setShowResult(true), 300);
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-green-600 dark:text-green-400';
      case 'negative': return 'text-red-600 dark:text-red-400';
      default: return 'text-gray-600 dark:text-gray-400';
    }
  };

  const getSentimentBadge = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'default';
      case 'negative': return 'destructive';
      default: return 'secondary';
    }
  };

  return (
    <Card className="p-6" data-testid="card-interactive-demo">
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
        Interactive Sentiment Examples
      </h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Choose an example:
          </h4>
          <div className="space-y-2">
            {examples.map((example, index) => (
              <Button
                key={index}
                variant={selectedExample === index ? "default" : "outline"}
                className="w-full text-left h-auto p-3 justify-start"
                onClick={() => handleExampleClick(index)}
                data-testid={`button-example-${index}`}
              >
                <div className="truncate">
                  {example.text.substring(0, 50)}...
                </div>
              </Button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Analysis Result:
          </h4>
          <Card className="bg-gray-50 dark:bg-slate-700" data-testid="card-demo-result">
            <CardContent className="p-4">
              <div className="mb-4">
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                  "{examples[selectedExample].text}"
                </p>
              </div>
              
              <AnimatePresence mode="wait">
                {showResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium">Sentiment:</span>
                      <Badge 
                        variant={getSentimentBadge(examples[selectedExample].sentiment)}
                        className="capitalize"
                        data-testid="badge-demo-sentiment"
                      >
                        {examples[selectedExample].sentiment}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Confidence:</span>
                        <span className="text-sm font-semibold" data-testid="text-demo-confidence">
                          {(examples[selectedExample].confidence * 100).toFixed(1)}%
                        </span>
                      </div>
                      <Progress 
                        value={examples[selectedExample].confidence * 100} 
                        className="w-full"
                        data-testid="progress-demo-confidence"
                      />
                    </div>
                    
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
                      {examples[selectedExample].description}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </div>
      </div>
    </Card>
  );
}