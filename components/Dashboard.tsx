
import React, { useState } from 'react';
import { SecurityAlert } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getAlertRemediation } from '../services/geminiService';

const MOCK_ALERTS: SecurityAlert[] = [
  { id: '1', severity: 'critical', title: 'SQL Injection Attempt', source: 'Web-Gateway-04', timestamp: '10:45:02', status: 'new' },
  { id: '2', severity: 'high', title: 'Suspicious LDAP Query', source: 'AD-Controller-01', timestamp: '10:42:15', status: 'investigating' },
  { id: '3', severity: 'medium', title: 'Multiple Failed SSH Logins', source: 'Jump-Host-PRD', timestamp: '10:38:55', status: 'resolved' },
  { id: '4', severity: 'low', title: 'New Device Discovered', source: 'Asset-Scanner', timestamp: '10:30:11', status: 'new' },
];

const MOCK_TRAFFIC = [
  { time: '09:00', ingress: 400, egress: 240 },
  { time: '10:00', ingress: 800, egress: 480 },
  { time: '11:00', ingress: 1200, egress: 700 },
  { time: '12:00', ingress: 1100, egress: 900 },
  { time: '13:00', ingress: 2400, egress: 1500 },
  { time: '14:00', ingress: 1800, egress: 1200 },
];

const Dashboard: React.FC = () => {
  const [selectedAlert, setSelectedAlert] = useState<SecurityAlert | null>(null);
  const [remediationPlan, setRemediationPlan] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [exporting, setExporting] = useState(false);

  const handleInvestigate = async (alert: SecurityAlert) => {
    setSelectedAlert(alert);
    setIsGenerating(true);
    setRemediationPlan(null);
    try {
      const plan = await getAlertRemediation(alert);
      setRemediationPlan(plan);
    } catch (err) {
      setRemediationPlan("Failed to generate IRPP. Link lost.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExport = () => {
    setExporting(true);
    setTimeout(() => {
      setExporting(false);
      alert("Executive Security Report Generated Successfully. Check your downloads.");
    }, 2000);
  };

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500 relative">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold">Threat Operations Center</h2>
          <p className="text-slate-400 mt-1">Enterprise-grade situational awareness and AI telemetry.</p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={handleExport}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center space-x-2 border border-slate-700"
          >
            {exporting ? <i className="fa-solid fa-spinner animate-spin"></i> : <i className="fa-solid fa-file-pdf"></i>}
            <span>{exporting ? 'EXPORTING...' : 'EXPORT EXECUTIVE PDF'}</span>
          </button>
          <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center space-x-2 shadow-lg shadow-emerald-900/20">
            <i className="fa-solid fa-rotate"></i>
            <span>REFRESH FEED</span>
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Active Incidents', value: '14', change: '+2', color: 'text-red-400', icon: 'fa-biohazard' },
          { label: 'Total Logs Analyzed', value: '1.2M', change: '84k/h', color: 'text-emerald-400', icon: 'fa-database' },
          { label: 'Network Throughput', value: '4.8 Gbps', change: 'Normal', color: 'text-blue-400', icon: 'fa-wave-square' },
          { label: 'Threats Blocked', value: '254', change: 'Last 24h', color: 'text-purple-400', icon: 'fa-shield-virus' },
        ].map((stat, i) => (
          <div key={i} className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl glass hover:border-slate-700 transition-colors relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 blur-3xl -z-10 group-hover:bg-white/10 transition-all"></div>
            <div className="flex justify-between items-start mb-4">
              <div className={`w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center ${stat.color} border border-slate-700/50`}>
                <i className={`fa-solid ${stat.icon} text-lg`}></i>
              </div>
              <span className="text-[10px] font-bold text-slate-500 bg-slate-800 px-2 py-1 rounded uppercase tracking-wide">
                {stat.change}
              </span>
            </div>
            <h3 className="text-slate-400 text-sm font-medium">{stat.label}</h3>
            <p className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900/50 border border-slate-800 rounded-2xl p-6 glass">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold">Cluster Traffic Metrics</h3>
            <div className="flex space-x-4 text-xs font-mono">
              <span className="flex items-center space-x-1"><div className="w-2 h-2 rounded-full bg-emerald-400"></div> <span className="text-slate-500 uppercase">Ingress</span></span>
              <span className="flex items-center space-x-1"><div className="w-2 h-2 rounded-full bg-blue-400"></div> <span className="text-slate-500 uppercase">Egress</span></span>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_TRAFFIC}>
                <defs>
                  <linearGradient id="colorIngress" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorEgress" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.4)' }} />
                <Area type="monotone" dataKey="ingress" stroke="#10b981" fillOpacity={1} fill="url(#colorIngress)" strokeWidth={3} />
                <Area type="monotone" dataKey="egress" stroke="#38bdf8" fillOpacity={1} fill="url(#colorEgress)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 glass flex flex-col relative overflow-hidden">
          <h3 className="text-lg font-bold mb-4">Latest Critical Alerts</h3>
          <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {MOCK_ALERTS.map((alert) => (
              <div 
                key={alert.id} 
                onClick={() => handleInvestigate(alert)}
                className={`p-3 bg-slate-800/50 border-l-4 rounded-r-lg transition-all group cursor-pointer hover:bg-slate-800 hover:scale-[1.02] ${
                  alert.severity === 'critical' ? 'border-red-500 glow-red animate-pulse-subtle shadow-lg shadow-red-900/5' : 
                  alert.severity === 'high' ? 'border-orange-500' : 'border-emerald-500'
                }`}
              >
                <div className="flex justify-between items-start">
                  <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                    alert.severity === 'critical' ? 'bg-red-500/20 text-red-400' : 
                    alert.severity === 'high' ? 'bg-orange-500/20 text-orange-400' : 
                    'bg-emerald-500/20 text-emerald-400'
                  }`}>
                    {alert.severity}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono tracking-tighter">{alert.timestamp}</span>
                </div>
                <h4 className="text-sm font-bold mt-2 group-hover:text-emerald-400 transition-colors flex justify-between items-center">
                  {alert.title}
                  <i className="fa-solid fa-chevron-right text-[10px] opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1"></i>
                </h4>
                <p className="text-[11px] text-slate-500 mt-1 uppercase tracking-widest font-bold">{alert.source}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedAlert && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={() => setSelectedAlert(null)}></div>
          <div className="relative w-full max-w-xl bg-slate-950 border-l border-slate-800 h-full shadow-2xl animate-in slide-in-from-right duration-500 flex flex-col">
            <div className="p-8 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl shadow-inner ${
                  selectedAlert.severity === 'critical' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                }`}>
                  <i className="fa-solid fa-shield-virus"></i>
                </div>
                <div>
                  <h3 className="font-bold text-xl leading-tight">Response Protocol #{selectedAlert.id}</h3>
                  <p className="text-[10px] text-slate-500 uppercase font-black tracking-[0.2em] mt-1">{selectedAlert.title}</p>
                </div>
              </div>
              <button onClick={() => setSelectedAlert(null)} className="text-slate-400 hover:text-white transition-colors bg-slate-800/50 w-10 h-10 rounded-full flex items-center justify-center">
                <i className="fa-solid fa-xmark text-lg"></i>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8 scroll-smooth custom-scrollbar">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800/50 glass">
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-2">Network Origin</p>
                  <p className="text-sm font-bold text-slate-200">{selectedAlert.source}</p>
                </div>
                <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800/50 glass">
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-2">Lifecycle State</p>
                  <div className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
                    <p className="text-sm font-bold uppercase text-emerald-400">{selectedAlert.status}</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900/20 rounded-3xl border border-slate-800/50 p-6">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center">
                  <i className="fa-solid fa-robot mr-3 text-emerald-500 text-lg"></i>
                  CyberSentinel Neural Briefing
                </h4>
                
                {isGenerating ? (
                  <div className="space-y-6">
                    <div className="h-4 bg-slate-800 rounded w-3/4 animate-pulse"></div>
                    <div className="h-4 bg-slate-800 rounded w-full animate-pulse"></div>
                    <div className="h-4 bg-slate-800 rounded w-5/6 animate-pulse"></div>
                    <div className="h-32 bg-slate-800/50 rounded-2xl w-full animate-pulse border border-slate-700/50"></div>
                    <p className="text-center text-[10px] font-black text-emerald-500 animate-pulse mt-8 tracking-widest">SYNCHRONIZING WITH GLOBAL THREAT DATABASE...</p>
                  </div>
                ) : (
                  <div className="prose prose-invert prose-emerald max-w-none text-slate-300 leading-relaxed">
                    <div className="bg-slate-950/80 p-8 rounded-3xl border border-emerald-500/10 whitespace-pre-wrap font-sans text-sm shadow-2xl leading-relaxed">
                      {remediationPlan}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="p-8 border-t border-slate-800 bg-slate-900/50 backdrop-blur-xl flex space-x-4">
              <button className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-black py-4 rounded-2xl transition-all flex items-center justify-center space-x-3 shadow-lg shadow-emerald-900/20 text-sm tracking-wide">
                <i className="fa-solid fa-check-double"></i>
                <span>ACKNOWLEDGE & CONTAIN</span>
              </button>
              <button className="px-6 bg-slate-800 hover:bg-slate-700 text-slate-400 rounded-2xl transition-all border border-slate-700">
                <i className="fa-solid fa-ellipsis-vertical"></i>
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .animate-pulse-subtle { animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.8; } }
        .glow-red { box-shadow: 0 0 30px rgba(239, 68, 68, 0.08); }
        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 20px; }
      `}</style>
    </div>
  );
};

export default Dashboard;
