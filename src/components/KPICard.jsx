import { useEffect, useState, useRef } from 'react';

const iconMap = {
  temperature: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  humidity: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m5.231 13.481L15 17.25m-4.5-15H5.625c-.621 0-1.125.504-1.125 1.125v16.5c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9zm3.75 11.625a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
    </svg>
  ),
  gas: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
    </svg>
  ),
  light: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
    </svg>
  )
};

const configMap = {
  temperature: {
    gradient: 'from-rose-500 to-orange-400',
    bg: 'bg-gradient-to-br from-rose-500/15 to-orange-500/10',
    iconBg: 'bg-gradient-to-br from-rose-500 to-orange-400',
    text: 'text-rose-400',
    glow: 'shadow-rose-500/20',
    emoji: '🌡️'
  },
  humidity: {
    gradient: 'from-blue-500 to-cyan-400',
    bg: 'bg-gradient-to-br from-blue-500/15 to-cyan-500/10',
    iconBg: 'bg-gradient-to-br from-blue-500 to-cyan-400',
    text: 'text-blue-400',
    glow: 'shadow-blue-500/20',
    emoji: '💧'
  },
  gas: {
    gradient: 'from-violet-500 to-purple-400',
    bg: 'bg-gradient-to-br from-violet-500/15 to-purple-500/10',
    iconBg: 'bg-gradient-to-br from-violet-500 to-purple-400',
    text: 'text-violet-400',
    glow: 'shadow-violet-500/20',
    emoji: '🧪'
  },
  light: {
    gradient: 'from-amber-500 to-yellow-400',
    bg: 'bg-gradient-to-br from-amber-500/15 to-yellow-500/10',
    iconBg: 'bg-gradient-to-br from-amber-500 to-yellow-400',
    text: 'text-amber-400',
    glow: 'shadow-amber-500/20',
    emoji: '☀️'
  }
};

function formatValue(val, decimals = 1) {
  if (val === null || val === undefined || !isFinite(val) || isNaN(val)) return '--';
  return val.toFixed(decimals);
}

function useAnimatedValue(targetValue, duration = 600) {
  const [displayValue, setDisplayValue] = useState(null);
  const animationRef = useRef(null);
  
  useEffect(() => {
    if (targetValue === null || targetValue === undefined || !isFinite(targetValue) || isNaN(targetValue)) {
      setDisplayValue(null);
      return;
    }
    
    const startValue = displayValue ?? targetValue;
    const startTime = performance.now();
    
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = startValue + (targetValue - startValue) * easeOut;
      
      setDisplayValue(current);
      
      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };
    
    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [targetValue, duration]);
  
  return displayValue;
}

export default function KPICard({ type, value, unit, label, min, max, avg, loading }) {
  const config = configMap[type];
  const icon = iconMap[type];
  const animatedValue = useAnimatedValue(value);
  
  const percentage = (min !== undefined && max !== undefined && value !== undefined && 
                     isFinite(min) && isFinite(max) && isFinite(value) && max !== min)
    ? Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100))
    : 50;

  if (loading) {
    return (
      <div className="relative overflow-hidden rounded-2xl bg-slate-800/40 backdrop-blur-sm p-5 border border-white/5">
        <div className="flex items-start justify-between mb-4">
          <div className="w-11 h-11 rounded-xl bg-slate-700/50 animate-pulse"></div>
          <div className="w-14 h-5 rounded-full bg-slate-700/50 animate-pulse"></div>
        </div>
        <div className="w-20 h-9 rounded bg-slate-700/50 animate-pulse mb-1"></div>
        <div className="w-28 h-4 rounded bg-slate-700/50 animate-pulse mb-4"></div>
        <div className="h-1.5 rounded-full bg-slate-700/50 animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className={`group relative overflow-hidden rounded-2xl bg-slate-800/40 backdrop-blur-sm p-5 border border-white/5 transition-all duration-300 hover:bg-slate-800/60 hover:border-white/10 hover:shadow-2xl hover:-translate-y-1 ${config.glow}`}>
      {/* Gradient accent */}
      <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${config.gradient} opacity-60`}></div>
      
      {/* Glow effect on hover */}
      <div className={`absolute -top-24 -right-24 w-48 h-48 rounded-full bg-gradient-to-br ${config.gradient} opacity-0 blur-3xl group-hover:opacity-10 transition-opacity duration-500`}></div>
      
      {/* Header */}
      <div className="relative flex items-start justify-between mb-4">
        <div className={`flex items-center justify-center w-11 h-11 rounded-xl ${config.iconBg} text-white shadow-lg ${config.glow} transition-transform duration-300 group-hover:scale-110`}>
          {icon}
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/20">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
          </span>
          <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-wider">Live</span>
        </div>
      </div>

      {/* Value */}
      <div className="relative mb-1">
        <span className="text-xs text-slate-500 mr-1">{config.emoji}</span>
        <span className={`text-3xl font-bold bg-gradient-to-r ${config.gradient} bg-clip-text text-transparent tabular-nums`}>
          {animatedValue !== null ? formatValue(animatedValue) : '--'}
        </span>
        <span className="text-sm font-medium text-slate-500 ml-1">{unit}</span>
      </div>

      {/* Label */}
      <p className="text-xs font-medium text-slate-400 mb-4">{label}</p>

      {/* Progress bar */}
      <div className="relative h-1.5 bg-slate-700/30 rounded-full overflow-hidden mb-4">
        <div 
          className={`absolute inset-y-0 left-0 bg-gradient-to-r ${config.gradient} rounded-full transition-all duration-700 ease-out`}
          style={{ width: `${percentage}%` }}
        >
          <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'MIN', value: min },
          { label: 'MAX', value: max },
          { label: 'AVG', value: avg }
        ].map((stat) => (
          <div key={stat.label} className="text-center py-2 px-1 rounded-lg bg-slate-900/30 hover:bg-slate-900/50 transition-colors">
            <p className="text-[8px] text-slate-500 uppercase tracking-wider font-semibold">{stat.label}</p>
            <p className={`text-xs font-bold ${config.text} tabular-nums`}>
              {formatValue(stat.value)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
