import { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import KPICard from './components/KPICard';
import LineChart from './components/LineChart';
import SensorChart from './components/SensorChart';
import PredictionChart from './components/PredictionChart';
import FeatureImportance from './components/FeatureImportance';
import SystemStats from './components/SystemStats';
import { fetchLatestData, fetchHistoricalData, fetchPredictions, fetchStats, checkHealth } from './services/api';

function App() {
  const [isDark, setIsDark] = useState(true);
  const [latestData, setLatestData] = useState(null);
  const [historicalData, setHistoricalData] = useState([]);
  const [predictions, setPredictions] = useState(null);
  const [stats, setStats] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const toggleTheme = () => setIsDark(prev => !prev);

  const fetchAllData = useCallback(async (showRefresh = false) => {
    try {
      if (showRefresh) setRefreshing(true);
      setError(null);
      
      const healthy = await checkHealth();
      setIsConnected(healthy);

      const [latest, history, pred, statistics] = await Promise.all([
        fetchLatestData(),
        fetchHistoricalData(100),
        fetchPredictions(),
        fetchStats()
      ]);

      setLatestData(latest);
      setHistoricalData(history?.data || []);
      setPredictions(pred);
      setStats(statistics);
      setLastUpdate(new Date().toISOString());
      setLoading(false);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError(err.message);
      setLoading(false);
    } finally {
      if (showRefresh) setRefreshing(false);
    }
  }, []);

  const handleRefresh = () => fetchAllData(true);

  useEffect(() => {
    fetchAllData();
    const interval = setInterval(() => fetchAllData(false), 30000);
    return () => clearInterval(interval);
  }, [fetchAllData]);

  const getStat = (obj, key, subkey) => {
    const val = obj?.[key]?.[subkey];
    if (val === null || val === undefined || !isFinite(val) || isNaN(val)) return undefined;
    return val;
  };

  return (
    <div className="min-h-screen bg-[#0a0f1a]">
      {/* Ambient background effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-500/8 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-violet-500/8 rounded-full blur-[150px]"></div>
        <div className="absolute top-1/2 right-0 w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-[120px]"></div>
      </div>

      <Header 
        isDark={isDark} 
        toggleTheme={toggleTheme} 
        lastUpdate={lastUpdate}
        isConnected={isConnected}
        onRefresh={handleRefresh}
        refreshing={refreshing}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Title Section */}
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1">
            Real-Time Monitoring Dashboard
          </h2>
          <p className="text-slate-400 text-sm">
            Live sensor data visualization • Cloud analytics • ML predictions
          </p>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 backdrop-blur-sm">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center">
              <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-red-400">Connection Error</p>
              <p className="text-xs text-red-400/70">{error}</p>
            </div>
          </div>
        )}

        {/* KPI Cards Section */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-5 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full"></div>
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Sensor Readings</h3>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <KPICard
              type="temperature"
              value={latestData?.temperature}
              unit="°C"
              label="Temperature"
              min={getStat(stats, 'temperature', 'min')}
              max={getStat(stats, 'temperature', 'max')}
              avg={getStat(stats, 'temperature', 'avg')}
              loading={loading}
            />
            <KPICard
              type="humidity"
              value={latestData?.humidity}
              unit="%"
              label="Humidity"
              min={getStat(stats, 'humidity', 'min')}
              max={getStat(stats, 'humidity', 'max')}
              avg={getStat(stats, 'humidity', 'avg')}
              loading={loading}
            />
            <KPICard
              type="gas"
              value={latestData?.gasValue}
              unit=""
              label="Gas Level (MQ)"
              min={getStat(stats, 'gasValue', 'min')}
              max={getStat(stats, 'gasValue', 'max')}
              avg={getStat(stats, 'gasValue', 'avg')}
              loading={loading}
            />
            <KPICard
              type="light"
              value={latestData?.ldrValue}
              unit=""
              label="Light Intensity"
              min={getStat(stats, 'ldrValue', 'min')}
              max={getStat(stats, 'ldrValue', 'max')}
              avg={getStat(stats, 'ldrValue', 'avg')}
              loading={loading}
            />
          </div>
        </section>

        {/* Time-Series Charts Section */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-5 bg-gradient-to-b from-rose-400 to-orange-500 rounded-full"></div>
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Time-Series Visualization</h3>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-3">
            <LineChart 
              data={historicalData} 
              title="Temperature & Humidity"
              isDark={isDark}
            />
            <SensorChart 
              data={historicalData} 
              title="Gas & Light Sensors"
              isDark={isDark}
            />
          </div>
          <p className="text-center text-xs text-slate-500">
            📡 Data collected continuously from IoT sensors via ThingSpeak cloud platform
          </p>
        </section>

        {/* ML Prediction Section */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-5 bg-gradient-to-b from-violet-400 to-purple-500 rounded-full"></div>
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Machine Learning Analysis</h3>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2">
              <PredictionChart
                predictions={predictions?.predictions}
                metrics={predictions?.metrics}
                isDark={isDark}
                loading={loading}
              />
            </div>
            <div>
              <FeatureImportance />
            </div>
          </div>
        </section>

        {/* System Stats Section */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-5 bg-gradient-to-b from-emerald-400 to-green-500 rounded-full"></div>
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">System Overview</h3>
          </div>
          <SystemStats 
            dataPoints={stats?.dataPoints} 
            lastUpdate={lastUpdate}
            isConnected={isConnected}
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
