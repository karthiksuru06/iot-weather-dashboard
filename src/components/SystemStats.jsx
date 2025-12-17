export default function SystemStats({ dataPoints, lastUpdate, isConnected }) {
  const stats = [
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
        </svg>
      ),
      label: 'Total Data Points',
      value: dataPoints?.toLocaleString() || '--',
      color: 'from-blue-500 to-cyan-500',
      glow: 'shadow-blue-500/20'
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      label: 'Update Interval',
      value: '20s',
      color: 'from-emerald-500 to-green-500',
      glow: 'shadow-emerald-500/20'
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
        </svg>
      ),
      label: 'ML Model',
      value: 'Random Forest',
      color: 'from-violet-500 to-purple-500',
      glow: 'shadow-violet-500/20'
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
        </svg>
      ),
      label: 'Cloud Platform',
      value: 'ThingSpeak',
      color: 'from-rose-500 to-pink-500',
      glow: 'shadow-rose-500/20'
    }
  ];

  const techBadges = [
    'ESP32', 'DHT11', 'MQ Sensor', 'LDR', 'ThingSpeak', 'React', 'Tailwind', 'Chart.js', 'Random Forest'
  ];

  return (
    <div className="space-y-4">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div 
            key={stat.label}
            className={`group relative overflow-hidden bg-slate-800/40 backdrop-blur-sm rounded-2xl p-4 border border-white/5 hover:border-white/10 transition-all hover:-translate-y-0.5 hover:shadow-xl ${stat.glow}`}
          >
            <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${stat.color} opacity-50`}></div>
            <div className="flex items-center gap-3 mb-3">
              <div className={`flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-lg ${stat.glow}`}>
                {stat.icon}
              </div>
            </div>
            <p className="text-lg font-bold text-white mb-0.5">{stat.value}</p>
            <p className="text-[10px] text-slate-500 uppercase tracking-wider">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Tech Stack Badges */}
      <div className="bg-slate-800/40 backdrop-blur-sm rounded-2xl p-4 border border-white/5">
        <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-3 font-semibold">Technology Stack</p>
        <div className="flex flex-wrap gap-2">
          {techBadges.map(badge => (
            <span 
              key={badge}
              className="px-2.5 py-1 text-[10px] font-medium bg-slate-900/50 text-slate-400 rounded-lg border border-slate-700/30 hover:border-slate-600/50 hover:text-slate-300 transition-colors"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>

      {/* Last Updated */}
      {lastUpdate && (
        <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
          <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
          <span>Last synchronized: {new Date(lastUpdate).toLocaleString()}</span>
        </div>
      )}
    </div>
  );
}

