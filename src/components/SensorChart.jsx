import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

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

export default function SensorChart({ data, title, isDark }) {
  const isEmpty = !data || data.length === 0;

  if (isEmpty) {
    return (
      <div className="bg-slate-800/40 backdrop-blur-sm rounded-2xl p-5 border border-white/5">
        <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
          <div className="flex gap-1">
            <span className="w-2.5 h-2.5 bg-violet-500 rounded-full"></span>
            <span className="w-2.5 h-2.5 bg-amber-500 rounded-full"></span>
          </div>
          {title}
        </h3>
        <div className="h-52 flex items-center justify-center text-slate-500">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-slate-700/50 flex items-center justify-center">
              <svg className="w-6 h-6 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
              </svg>
            </div>
            <p className="text-sm">Waiting for data...</p>
          </div>
        </div>
      </div>
    );
  }

  const displayData = data.slice(-40);
  const labels = displayData.map(d => {
    const date = new Date(d.timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  });

  const hasGasData = displayData.some(d => d.gasValue && d.gasValue > 0);
  const hasLdrData = displayData.some(d => d.ldrValue && d.ldrValue > 0);

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Gas Level (MQ)',
        data: displayData.map(d => d.gasValue || 0),
        borderColor: '#8b5cf6',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 5,
        borderWidth: 2.5,
        yAxisID: 'y'
      },
      {
        label: 'Light Intensity (LDR)',
        data: displayData.map(d => d.ldrValue || 0),
        borderColor: '#f59e0b',
        backgroundColor: 'rgba(245, 158, 11, 0.08)',
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 5,
        borderWidth: 2.5,
        yAxisID: 'y1'
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: {
        position: 'top',
        align: 'end',
        labels: {
          color: '#94a3b8',
          usePointStyle: true,
          pointStyle: 'circle',
          padding: 15,
          font: { size: 11, family: 'inherit' }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        titleColor: '#f1f5f9',
        bodyColor: '#cbd5e1',
        borderColor: '#334155',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        bodyFont: { family: 'inherit' }
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(51, 65, 85, 0.3)', drawBorder: false },
        ticks: { color: '#64748b', font: { size: 10 }, maxTicksLimit: 6, maxRotation: 0 }
      },
      y: {
        type: 'linear',
        position: 'left',
        grid: { color: 'rgba(51, 65, 85, 0.3)', drawBorder: false },
        ticks: { color: '#8b5cf6', font: { size: 10 }, padding: 8 },
        title: { display: true, text: 'Gas', color: '#8b5cf6', font: { size: 10 } },
        min: hasGasData ? undefined : 0,
        suggestedMax: hasGasData ? undefined : 100
      },
      y1: {
        type: 'linear',
        position: 'right',
        grid: { drawOnChartArea: false },
        ticks: { color: '#f59e0b', font: { size: 10 }, padding: 8 },
        title: { display: true, text: 'LDR', color: '#f59e0b', font: { size: 10 } },
        min: hasLdrData ? undefined : 0,
        suggestedMax: hasLdrData ? undefined : 100
      }
    }
  };

  return (
    <div className="bg-slate-800/40 backdrop-blur-sm rounded-2xl p-5 border border-white/5 hover:border-white/10 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-white flex items-center gap-2">
          <div className="flex gap-1">
            <span className="w-2.5 h-2.5 bg-violet-500 rounded-full"></span>
            <span className="w-2.5 h-2.5 bg-amber-500 rounded-full"></span>
          </div>
          {title}
        </h3>
        <span className="text-[10px] text-slate-500 bg-slate-900/50 px-2.5 py-1 rounded-full border border-slate-700/30">
          {displayData.length} points
        </span>
      </div>
      <div className="h-52">
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
}
