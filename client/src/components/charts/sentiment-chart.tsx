import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { SentimentStats } from "@shared/schema";
import { useTheme } from "../theme-provider";

ChartJS.register(ArcElement, Tooltip, Legend);

interface SentimentChartProps {
  data?: SentimentStats;
  isLoading: boolean;
}

export default function SentimentChart({ data, isLoading }: SentimentChartProps) {
  const { theme } = useTheme();

  if (isLoading || !data) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  const chartData = {
    labels: ['Positive', 'Negative', 'Neutral'],
    datasets: [
      {
        data: [
          data.positivePercentage || 0,
          data.negativePercentage || 0,
          data.neutralPercentage || 0
        ],
        backgroundColor: [
          'hsl(142.1, 76.2%, 36.3%)', // sentiment-positive
          'hsl(0, 84.2%, 60.2%)',     // sentiment-negative
          'hsl(215.4, 16.3%, 46.9%)'  // sentiment-neutral
        ],
        borderWidth: 0,
        borderRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 20,
          usePointStyle: true,
          color: theme === 'dark' ? '#f8fafc' : '#0f172a',
          font: {
            family: 'Inter, system-ui, sans-serif',
          },
        },
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            return `${context.label}: ${context.parsed.toFixed(1)}%`;
          }
        }
      }
    },
  };

  return (
    <div className="h-full" data-testid="chart-sentiment-distribution">
      <Doughnut data={chartData} options={options} />
    </div>
  );
}
