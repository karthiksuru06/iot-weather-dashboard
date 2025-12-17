export default function FeatureImportance() {
  const features = [
    { name: 'Humidity', importance: 45, color: 'from-blue-500 to-cyan-400', icon: '💧' },
    { name: 'Light Intensity', importance: 32, color: 'from-amber-500 to-yellow-400', icon: '☀️' },
    { name: 'Gas Level', importance: 23, color: 'from-violet-500 to-purple-400', icon: '🧪' }
  ];

  return (
    <div className="h-full bg-slate-800/40 backdrop-blur-sm rounded-2xl p-5 border border-white/5">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-500 text-white">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
          </svg>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white">Feature Importance</h4>
          <p className="text-[10px] text-slate-500">Random Forest Analysis</p>
        </div>
      </div>

      {/* Features */}
      <div className="space-y-4">
        {features.map((feature, index) => (
          <div key={feature.name} className="group">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <span className="text-sm">{feature.icon}</span>
                <span className="text-xs font-medium text-slate-300">{feature.name}</span>
              </div>
              <span className={`text-xs font-bold bg-gradient-to-r ${feature.color} bg-clip-text text-transparent`}>
                {feature.importance}%
              </span>
            </div>
            <div className="relative h-2 bg-slate-700/30 rounded-full overflow-hidden">
              <div 
                className={`absolute inset-y-0 left-0 bg-gradient-to-r ${feature.color} rounded-full transition-all duration-1000 ease-out`}
                style={{ 
                  width: `${feature.importance}%`,
                  animationDelay: `${index * 200}ms`
                }}
              >
                <div className="absolute inset-0 bg-white/10"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Info */}
      <div className="mt-5 pt-4 border-t border-slate-700/30">
        <div className="flex items-start gap-2 text-[10px] text-slate-500">
          <svg className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
          </svg>
          <p>Feature importance calculated using Mean Decrease in Impurity (MDI) from the trained Random Forest model.</p>
        </div>
      </div>

      {/* Model Badge */}
      <div className="mt-4 flex items-center justify-center">
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900/50 rounded-full border border-slate-700/30">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
          <span className="text-[10px] font-medium text-slate-400">Model: Random Forest Regressor</span>
        </div>
      </div>
    </div>
  );
}

