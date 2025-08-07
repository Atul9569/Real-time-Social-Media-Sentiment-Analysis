import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, MessageCircle, Smile, Frown, Meh, RefreshCw, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTweets } from "@/hooks/use-tweets";
import { useSentimentStats } from "@/hooks/use-sentiment";
import TweetFeed from "@/components/tweet-feed";
import SentimentChart from "@/components/charts/sentiment-chart";
import TimelineChart from "@/components/charts/timeline-chart";

export default function Dashboard() {
  const [keyword, setKeyword] = useState("#AI");
  const [searchKeyword, setSearchKeyword] = useState("#AI");
  
  const { data: tweets, isLoading: tweetsLoading, refetch: refetchTweets } = useTweets(searchKeyword);
  const { data: stats, isLoading: statsLoading } = useSentimentStats(searchKeyword);

  const handleSearch = () => {
    setSearchKeyword(keyword);
    refetchTweets();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const getSentimentTrend = () => {
    if (!stats) return { icon: Minus, color: "text-gray-500", text: "No data" };
    
    const total = stats.positive + stats.negative + stats.neutral;
    if (total === 0) return { icon: Minus, color: "text-gray-500", text: "No data" };
    
    const positiveRatio = stats.positive / total;
    const negativeRatio = stats.negative / total;
    
    if (positiveRatio > 0.6) return { icon: TrendingUp, color: "text-green-500", text: "Very Positive" };
    if (positiveRatio > 0.4) return { icon: TrendingUp, color: "text-green-400", text: "Positive" };
    if (negativeRatio > 0.6) return { icon: TrendingDown, color: "text-red-500", text: "Very Negative" };
    if (negativeRatio > 0.4) return { icon: TrendingDown, color: "text-red-400", text: "Negative" };
    return { icon: Minus, color: "text-gray-500", text: "Neutral" };
  };

  const trend = getSentimentTrend();

  return (
    <motion.div 
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Dashboard Header */}
      <motion.div 
        className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6 }}
      >
        <div>
          <div className="flex items-center space-x-4 mb-2">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Sentiment Dashboard
            </h1>
            <div className="flex items-center space-x-2">
              <trend.icon className={`h-5 w-5 ${trend.color}`} />
              <Badge variant="outline" className={trend.color}>
                {trend.text}
              </Badge>
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-300">
            Real-time social media sentiment analysis for "{searchKeyword}"
          </p>
        </div>
        
        {/* Search Bar */}
        <motion.div 
          className="mt-4 lg:mt-0 lg:w-96"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="flex space-x-2">
            <Input
              type="text"
              placeholder="Search keywords or hashtags..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 transition-all duration-200 focus:ring-2 focus:ring-primary"
              data-testid="input-keyword-search"
            />
            <Button 
              onClick={handleSearch}
              disabled={tweetsLoading}
              className="transition-all duration-200 hover:scale-105"
              data-testid="button-search"
            >
              {tweetsLoading ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
            </Button>
          </div>
        </motion.div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <AnimatePresence mode="wait">
          {[
            {
              title: "Total Tweets",
              value: statsLoading ? "..." : stats?.total || 0,
              icon: MessageCircle,
              color: "blue",
              testId: "card-total-tweets",
              delay: 0.1
            },
            {
              title: "Positive",
              value: statsLoading ? "..." : `${stats?.positivePercentage?.toFixed(1) || 0}%`,
              icon: Smile,
              color: "green",
              textColor: "sentiment-positive",
              testId: "card-positive-sentiment",
              delay: 0.2
            },
            {
              title: "Negative", 
              value: statsLoading ? "..." : `${stats?.negativePercentage?.toFixed(1) || 0}%`,
              icon: Frown,
              color: "red",
              textColor: "sentiment-negative",
              testId: "card-negative-sentiment",
              delay: 0.3
            },
            {
              title: "Neutral",
              value: statsLoading ? "..." : `${stats?.neutralPercentage?.toFixed(1) || 0}%`,
              icon: Meh,
              color: "gray",
              textColor: "sentiment-neutral",
              testId: "card-neutral-sentiment",
              delay: 0.4
            }
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: stat.delay, duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
              className="transform transition-all duration-200"
            >
              <Card data-testid={stat.testId} className="hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                        {stat.title}
                      </p>
                      <motion.p 
                        className={`text-2xl font-bold ${stat.textColor || 'text-gray-900 dark:text-white'}`}
                        key={stat.value}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        {stat.value}
                      </motion.p>
                    </div>
                    <motion.div 
                      className={`w-12 h-12 bg-${stat.color}-100 dark:bg-${stat.color}-900 rounded-lg flex items-center justify-center`}
                      whileHover={{ rotate: 15 }}
                      transition={{ duration: 0.2 }}
                    >
                      <stat.icon className={`h-6 w-6 text-${stat.color}-600 dark:text-${stat.color}-400`} />
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Charts and Feed Grid */}
      <motion.div 
        className="grid lg:grid-cols-3 gap-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        {/* Charts Section */}
        <motion.div 
          className="lg:col-span-2 space-y-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          {/* Sentiment Distribution Chart */}
          <Card data-testid="card-sentiment-chart" className="hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <CardTitle>Sentiment Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <SentimentChart data={stats} loading={statsLoading} />
              </div>
            </CardContent>
          </Card>

          {/* Timeline Chart */}
          <Card data-testid="card-timeline-chart" className="hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <CardTitle>Sentiment Trends (Last 24 Hours)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <TimelineChart keyword={searchKeyword} />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Real-time Tweet Feed */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <Card data-testid="card-tweet-feed" className="hover:shadow-lg transition-all duration-300">
            <CardHeader className="border-b">
              <CardTitle>Live Tweet Feed</CardTitle>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Real-time sentiment analysis
              </p>
            </CardHeader>
            <CardContent className="p-0">
              <TweetFeed tweets={tweets} loading={tweetsLoading} />
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
