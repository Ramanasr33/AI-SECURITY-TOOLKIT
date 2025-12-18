
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';

const RADAR_DATA = [
  { subject: 'Compute', A: 120, B: 110 },
  { subject: 'Storage', A: 98, B: 130 },
  { subject: 'IOPS', A: 86, B: 130 },
  { subject: 'Latency', A: 99, B: 100 },
  { subject: 'Threats', A: 85, B: 90 },
  { subject: 'Uptime', A: 65, B: 85 },
];

const PIE_DATA = [
  { name: 'Encrypted', value: 400 },
  { name: 'Plaintext', value: 300 },
  { name: 'Legacy', value: 100 },
  { name: 'Unknown', value: 200 },
];

const COLORS = ['#10b981', '#38bdf8', '#f59e0b', '#ef4444'];

const Monitoring: React.FC = () => {
  return (
    <div className="p-8 space-y-8 animate-in zoom-in-95 duration-500">
      <header className="flex justify-between items-center bg-slate-900/40 p-6 rounded-3xl border border-slate-800/50 glass">
        <div className="flex items-center space-x-6">
          {/* HIGH-END MONITORING LOGO */}
          <div className="relative w-16 h-16">
            <svg viewBox="0 0 100 100" className="absolute inset-0 animate-spin-slow opacity-20 text-emerald-500">
              <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="10 5" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="w-12 h-12 bg-emerald-500/10 rounded-full border border-emerald-500/30 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute w-full h-0.5 bg-emerald-500/40 animate-radar-sweep top-1/2 left-0 origin-center"></div>
                  <i className="fa-solid fa-satellite-dish text-emerald-400 text-xl relative z-10"></i>
               </div>
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-black text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 uppercase tracking-widest">Live</span>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Global Telemetry Hub v4.2</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight">Sentinel <span className="text-emerald-400">Observer</span></h2>
          </div>
        </div>
        
        <div className="hidden md:flex space-x-8">
           <div className="text-right">
              <p className="text-[10px] text-slate-500 font-bold uppercase">Uptime</p>
              <p className="text-lg font-mono text-slate-200">99.998%</p>
           </div>
           <div className="text-right">
              <p className="text-[10px] text-slate-500 font-bold uppercase">Nodes</p>
              <p className="text-lg font-mono text-slate-200">2,142</p>
           </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 glass group hover:border-emerald-500/30 transition-all">
          <h3 className="text-lg font-bold mb-6 flex items-center space-x-2">
            <i className="fa-solid fa-compass text-emerald-400"></i>
            <span>Neural Cluster Vectors</span>
          </h3>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={RADAR_DATA}>
                <PolarGrid stroke="#1e293b" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                <Radar name="PRD" dataKey="A" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
                <Radar name="STG" dataKey="B" stroke="#38bdf8" fill="#38bdf8" fillOpacity={0.6} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 glass flex flex-col group hover:border-blue-500/30 transition-all">
          <h3 className="text-lg font-bold mb-6 flex items-center space-x-2">
            <i className="fa-solid fa-shield-halved text-emerald-400"></i>
            <span>Network Traffic Integrity</span>
          </h3>
          <div className="flex-1 flex flex-col items-center">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={70} outerRadius={110} paddingAngle={8} dataKey="value">
                    {PIE_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="rgba(0,0,0,0.1)" strokeWidth={4} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-4 w-full mt-4">
              {PIE_DATA.map((item, idx) => (
                <div key={idx} className="flex items-center space-x-4 bg-slate-950/40 p-4 rounded-2xl border border-slate-800 hover:border-slate-700 transition-colors">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx] }}></div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">{item.name}</p>
                    <p className="text-sm font-bold text-slate-200">{item.value}k pkts</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes radar-sweep {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .animate-spin-slow { animation: spin-slow 12s linear infinite; }
        .animate-radar-sweep { animation: radar-sweep 2s linear infinite; }
      `}</style>
    </div>
  );
};

export default Monitoring;
