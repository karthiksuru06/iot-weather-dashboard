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

export default function LineChart({ data, title, isDark }) {
  const isEmpty = !data || data.length === 0;
  
  if (isEmpty) {
    return (
      <div className="bg-slate-800/40 backdrop-blur-sm rounded-2xl p-5 border border-white/5">
        <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
          <div className="flex gap-1">
            <span className="w-2.5 h-2.5 bg-rose-500 rounded-full"></span>
            <span className="w-2.5 h-2.5 bg-cyan-500 rounded-full"></span>
          </div>
          {title}
        </h3>
        <div className="h-52 flex items-center justify-center text-slate-500">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-slate-700/50 flex items-center justify-center">
              <svg className="w-6 h-6 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5" />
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

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Temperature (°C)',
        data: displayData.map(d => d.temperature),
        borderColor: '#f43f5e',
        backgroundColor: 'rgba(244, 63, 94, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 5,
        borderWidth: 2.5,
        yAxisID: 'y'
      },
      {
        label: 'Humidity (%)',
        data: displayData.map(d => d.humidity),
        borderColor: '#06b6d4',
        backgroundColor: 'rgba(6, 182, 212, 0.08)',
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
        ticks: { color: '#f43f5e', font: { size: 10 }, padding: 8 },
        title: { display: true, text: 'Temp (°C)', color: '#f43f5e', font: { size: 10 } }
      },
      y1: {
        type: 'linear',
        position: 'right',
        grid: { drawOnChartArea: false },
        ticks: { color: '#06b6d4', font: { size: 10 }, padding: 8 },
        title: { display: true, text: 'Humidity (%)', color: '#06b6d4', font: { size: 10 } }
      }
    }
  };

  return (
    <div className="bg-slate-800/40 backdrop-blur-sm rounded-2xl p-5 border border-white/5 hover:border-white/10 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-white flex items-center gap-2">
          <div className="flex gap-1">
            <span className="w-2.5 h-2.5 bg-rose-500 rounded-full"></span>
            <span className="w-2.5 h-2.5 bg-cyan-500 rounded-full"></span>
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
