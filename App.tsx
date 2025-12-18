
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import LogAnalyzer from './components/LogAnalyzer';
import Intelligence from './components/Intelligence';
import Monitoring from './components/Monitoring';
import VulnHub from './components/VulnHub';
import PentestAI from './components/PentestAI';
import { ToolView } from './types';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ToolView>(ToolView.DASHBOARD);

  const renderView = () => {
    switch (activeView) {
      case ToolView.DASHBOARD:
        return <Dashboard />;
      case ToolView.LOG_ANALYZER:
        return <LogAnalyzer />;
      case ToolView.INTEL_HUB:
        return <Intelligence />;
      case ToolView.MONITORING:
        return <Monitoring />;
      case ToolView.VULN_HUB:
        return <VulnHub />;
      case ToolView.PENTEST:
        return <PentestAI />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-950 cyber-grid overflow-hidden">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      
      <main className="flex-1 overflow-y-auto relative">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/5 blur-[150px] rounded-full -z-10 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 blur-[150px] rounded-full -z-10 animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {renderView()}

        {/* Global Floating Status Bar */}
        <div className="fixed bottom-6 right-8 glass px-6 py-3 rounded-2xl border border-slate-800 flex items-center space-x-6 z-50 shadow-2xl shadow-black/50">
          <div className="flex items-center space-x-3">
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">SENTINEL-X CORE: ONLINE</span>
          </div>
          <div className="w-px h-4 bg-slate-800"></div>
          <div className="flex items-center space-x-3">
            <i className="fa-solid fa-crown text-blue-500 text-[10px]"></i>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">ENTERPRISE LICENSE</span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
