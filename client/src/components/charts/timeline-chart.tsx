import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { useTheme } from "../theme-provider";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function TimelineChart() {
  const { theme } = useTheme();

  // Sample data - in production this would come from API
  const chartData = {
    labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
    datasets: [
      {
        label: 'Positive',
        data: [45, 52, 67, 73, 69, 58, 62],
        borderColor: 'hsl(142.1, 76.2%, 36.3%)',
        backgroundColor: 'hsla(142.1, 76.2%, 36.3%, 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Negative',
        data: [23, 19, 15, 12, 18, 22, 20],
        borderColor: 'hsl(0, 84.2%, 60.2%)',
        backgroundColor: 'hsla(0, 84.2%, 60.2%, 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Neutral',
        data: [32, 29, 18, 15, 13, 20, 18],
        borderColor: 'hsl(215.4, 16.3%, 46.9%)',
        backgroundColor: 'hsla(215.4, 16.3%, 46.9%, 0.1)',
        tension: 0.4,
        fill: true,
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
          color: theme === 'dark' ? '#f8fafc' : '#0f172a',
          font: {
            family: 'Inter, system-ui, sans-serif',
          },
        },
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            return `${context.dataset.label}: ${context.parsed.y}%`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          color: theme === 'dark' ? '#94a3b8' : '#64748b',
          callback: function(value: any) {
            return value + '%';
          }
        },
        grid: {
          color: theme === 'dark' ? '#334155' : '#e2e8f0',
        },
      },
      x: {
        ticks: {
          color: theme === 'dark' ? '#94a3b8' : '#64748b',
        },
        grid: {
          color: theme === 'dark' ? '#334155' : '#e2e8f0',
        },
      },
    },
  };

  return (
    <div className="h-full" data-testid="chart-sentiment-timeline">
      <Line data={chartData} options={options} />
    </div>
  );
}
