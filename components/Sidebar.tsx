
import React from 'react';
import { ToolView } from '../types';

interface SidebarProps {
  activeView: ToolView;
  setActiveView: (view: ToolView) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  const menuItems = [
    { id: ToolView.DASHBOARD, icon: 'fa-gauge-high', label: 'Operations' },
    { id: ToolView.MONITORING, icon: 'fa-chart-network', label: 'Monitoring' },
    { id: ToolView.VULN_HUB, icon: 'fa-microscope', label: 'Vuln Hub' },
    { id: ToolView.LOG_ANALYZER, icon: 'fa-terminal', label: 'Log Analysis' },
    { id: ToolView.PENTEST, icon: 'fa-ghost', label: 'Pentest AI', premium: true },
    { id: ToolView.INTEL_HUB, icon: 'fa-brain-circuit', label: 'Intel Hub' },
  ];

  return (
    <div className="w-64 h-full bg-slate-950/80 border-r border-slate-800 flex flex-col pt-8 glass relative">
      <div className="px-6 mb-10 flex items-center space-x-3">
        <div className="relative">
          <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center border border-emerald-500/30">
            <i className="fa-solid fa-shield-halved text-emerald-400 text-xl"></i>
          </div>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-slate-950"></div>
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight">Cyber<span className="text-emerald-400">Sentinel</span></h1>
          <div className="flex items-center space-x-1">
            <span className="text-[9px] text-slate-500 uppercase tracking-widest font-black">Enterprise</span>
            <div className="w-1 h-1 rounded-full bg-blue-400"></div>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
              activeView === item.id 
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm shadow-emerald-500/5' 
                : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
            }`}
          >
            <i className={`fa-solid ${item.icon} text-lg transition-transform duration-300 group-hover:scale-110`}></i>
            <span className="font-medium text-sm">{item.label}</span>
            {item.premium && (
              <span className="ml-auto text-[8px] font-black bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded border border-blue-500/30 uppercase tracking-tighter">Pro</span>
            )}
            {activeView === item.id && !item.premium && (
              <div className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
            )}
          </button>
        ))}
      </nav>

      {/* Monetization & Billing Section */}
      <div className="px-4 py-6 border-t border-slate-800/50">
        <div className="space-y-4">
           <div className="flex items-center justify-between px-4 text-slate-500 hover:text-slate-300 cursor-pointer transition-colors group">
              <span className="text-[10px] font-bold uppercase tracking-widest">Billing & API</span>
              <i className="fa-solid fa-credit-card text-xs group-hover:text-emerald-400"></i>
           </div>
           <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl p-4 border border-slate-800 relative overflow-hidden group cursor-pointer hover:border-emerald-500/50 transition-all">
            <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/5 blur-xl -z-10 group-hover:bg-emerald-500/10 transition-all"></div>
            <div className="flex items-center space-x-2 text-xs font-semibold text-emerald-500 mb-2">
              <i className="fa-solid fa-crown text-[10px]"></i>
              <span>SUBSCRIPTION ACTIVE</span>
            </div>
            <div className="text-[10px] text-slate-400 mb-3 font-mono">ID: CS-293-841-ENT</div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full w-[100%] transition-all" />
            </div>
            <div className="mt-3 flex justify-between items-center text-[10px]">
               <span className="text-slate-500">Next billing: Oct 2025</span>
               <span className="text-emerald-400 font-bold">$9,400/mo</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
