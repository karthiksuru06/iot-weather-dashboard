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

function formatMetric(val) {
  if (val === null || val === undefined || !isFinite(val) || isNaN(val)) return '--';
  return val.toFixed(3);
}

export default function PredictionChart({ predictions, metrics, isDark, loading }) {
  if (loading) {
    return (
      <div className="h-full bg-slate-800/40 backdrop-blur-sm rounded-2xl p-5 border border-white/5">
        <div className="flex items-center justify-between mb-4">
          <div className="w-56 h-6 bg-slate-700/50 rounded animate-pulse"></div>
          <div className="w-20 h-6 bg-slate-700/50 rounded-full animate-pulse"></div>
        </div>
        <div className="w-full h-52 bg-slate-700/30 rounded-xl animate-pulse"></div>
      </div>
    );
  }

  const isEmpty = !predictions || predictions.length === 0;

  if (isEmpty) {
    return (
      <div className="h-full bg-slate-800/40 backdrop-blur-sm rounded-2xl p-5 border border-white/5">
        <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
          <span className="text-violet-400">🧠</span>
          ML-Based Temperature Prediction
        </h3>
        <div className="h-52 flex items-center justify-center text-slate-500">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-slate-700/50 flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
              </svg>
            </div>
            <p className="text-sm">Waiting for predictions...</p>
          </div>
        </div>
      </div>
    );
  }

  const displayData = predictions.slice(-30);
  const labels = displayData.map(d => {
    const date = new Date(d.timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  });

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Actual Temperature',
        data: displayData.map(d => d.actual),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointHoverRadius: 6,
        borderWidth: 2.5,
        pointBackgroundColor: '#3b82f6',
        pointBorderColor: '#1e293b',
        pointBorderWidth: 2
      },
      {
        label: 'Predicted Temperature',
        data: displayData.map(d => d.predicted),
        borderColor: '#22c55e',
        backgroundColor: 'transparent',
        tension: 0.4,
        pointRadius: 3,
        pointHoverRadius: 6,
        borderWidth: 2.5,
        borderDash: [6, 4],
        pointBackgroundColor: '#22c55e',
        pointBorderColor: '#1e293b',
        pointBorderWidth: 2,
        pointStyle: 'rectRot'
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
        bodyFont: { family: 'inherit' },
        callbacks: {
          label: ctx => `${ctx.dataset.label}: ${ctx.parsed.y?.toFixed(2) ?? '--'}°C`
        }
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(51, 65, 85, 0.3)', drawBorder: false },
        ticks: { color: '#64748b', font: { size: 10 }, maxTicksLimit: 8, maxRotation: 0 }
      },
      y: {
        grid: { color: 'rgba(51, 65, 85, 0.3)', drawBorder: false },
        ticks: { color: '#64748b', font: { size: 10 }, callback: v => v + '°C', padding: 8 }
      }
    }
  };

  return (
    <div className="h-full bg-slate-800/40 backdrop-blur-sm rounded-2xl p-5 border border-white/5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h3 className="font-semibold text-white flex items-center gap-2">
            <span className="text-violet-400">🧠</span>
            ML-Based Temperature Prediction
          </h3>
          <p className="text-[10px] text-slate-500 mt-0.5">Random Forest Regressor</p>
        </div>
        <span className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-semibold rounded-full border border-emerald-500/20">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
          Active
        </span>
      </div>

      {/* Legend Info */}
      <div className="flex flex-wrap items-center gap-4 mb-4 text-[10px] text-slate-500">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-0.5 bg-blue-500 rounded"></span>
          🔵 Actual
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-0.5 bg-emerald-500 rounded border-dashed"></span>
          🟢 Predicted
        </span>
        <span className="text-slate-600">|</span>
        <span>Features: Humidity, Gas, Light</span>
      </div>

      {/* Chart */}
      <div className="h-48 mb-4">
        <Line data={chartData} options={options} />
      </div>

      {/* Metrics - Only show MAE and RMSE */}
      {metrics && (
        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-700/30">
          <div className="text-center p-3 rounded-xl bg-blue-500/10 border border-blue-500/20">
            <p className="text-[9px] text-slate-500 uppercase tracking-wider mb-1 font-semibold">MAE</p>
            <p className="text-xl font-bold text-blue-400 tabular-nums">{formatMetric(metrics.mae)}</p>
            <p className="text-[9px] text-slate-500">°C</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-violet-500/10 border border-violet-500/20">
            <p className="text-[9px] text-slate-500 uppercase tracking-wider mb-1 font-semibold">RMSE</p>
            <p className="text-xl font-bold text-violet-400 tabular-nums">{formatMetric(metrics.rmse)}</p>
            <p className="text-[9px] text-slate-500">°C</p>
          </div>
        </div>
      )}

      {/* Caption */}
      <p className="mt-4 text-[10px] text-slate-500 text-center italic">
        Model trained on historical IoT sensor data collected over multiple days.
      </p>
    </div>
  );
}
