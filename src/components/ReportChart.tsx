import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Title,
  Filler,
  ChartOptions,
  ChartData
} from 'chart.js';
import { useMemo } from 'react';
import { Report } from '@/types/types';
import { useTheme } from '@/contexts/ThemeContext';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Title,
  Filler
);

interface ReportChartProps {
  reports: Report[];
}

export default function ReportChart({ reports }: ReportChartProps) {
  const { darkMode } = useTheme();

  const options: ChartOptions<'line'> = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: darkMode ? '#e5e7eb' : '#374151',
          font: {
            weight: 'bold'
          }
        }
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: darkMode ? '#1f2937' : '#ffffff',
        titleColor: darkMode ? '#f3f4f6' : '#111827',
        bodyColor: darkMode ? '#e5e7eb' : '#374151',
        borderColor: darkMode ? '#4b5563' : '#d1d5db',
        borderWidth: 1
      },
      title: {
        display: true,
        text: 'Outage Reports Timeline',
        color: darkMode ? '#f3f4f6' : '#111827',
        font: {
          size: 16,
          weight: 'bold' as const
        }
      }
    },
    scales: {
      x: {
        grid: {
          color: darkMode ? 'rgba(229, 231, 235, 0.1)' : 'rgba(209, 213, 219, 0.5)'
        },
        ticks: {
          color: darkMode ? '#9ca3af' : '#6b7280'
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: darkMode ? 'rgba(229, 231, 235, 0.1)' : 'rgba(209, 213, 219, 0.5)'
        },
        ticks: {
          color: darkMode ? '#9ca3af' : '#6b7280',
          stepSize: 1
        }
      }
    },
    elements: {
      point: {
        radius: 4,
        hoverRadius: 6,
        backgroundColor: darkMode ? '#3b82f6' : '#2563eb'
      }
    }
  }), [darkMode]);

  const data: ChartData<'line'> = useMemo(() => {
    const now = new Date();
    const buckets: { [key: string]: number } = {};

    // Create 24 hourly buckets
    for (let i = 23; i >= 0; i--) {
      const hour = new Date(now.getTime() - i * 60 * 60 * 1000);
      const label = hour.toLocaleTimeString([], { hour: '2-digit', hour12: false });
      buckets[label] = 0;
    }

    // Count reports in each bucket
    reports.forEach(report => {
      const hour = new Date(report.timestamp).toLocaleTimeString([], { hour: '2-digit', hour12: false });
      if (buckets[hour] !== undefined) {
        buckets[hour]++;
      }
    });

    return {
      labels: Object.keys(buckets),
      datasets: [
        {
          label: 'Outage Reports',
          data: Object.values(buckets),
          fill: true,
          backgroundColor: darkMode 
            ? 'rgba(59, 130, 246, 0.2)' 
            : 'rgba(37, 99, 235, 0.2)',
          borderColor: darkMode 
            ? 'rgb(59, 130, 246)' 
            : 'rgb(37, 99, 235)',
          borderWidth: 2,
          tension: 0.3,
          pointBackgroundColor: darkMode 
            ? 'rgb(59, 130, 246)' 
            : 'rgb(37, 99, 235)',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: darkMode 
            ? 'rgb(59, 130, 246)' 
            : 'rgb(37, 99, 235)'
        },
      ],
    };
  }, [reports, darkMode]);

  return (
    <div className={`mb-8 p-4 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow`}>
      <div className="h-80">
        <Line data={data} options={options} />
      </div>
      <div className={`mt-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
        Showing outage reports from the last 24 hours
      </div>
    </div>
  );
}