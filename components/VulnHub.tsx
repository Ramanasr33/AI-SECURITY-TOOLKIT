
import React, { useState } from 'react';
import { Vulnerability } from '../types';
import { analyzeVulnerability } from '../services/geminiService';

const MOCK_VULNS: Vulnerability[] = [
  { cveId: 'CVE-2024-21626', service: 'runc', version: 'v1.1.11', severity: 'CRITICAL', exploitability: 9.8 },
  { cveId: 'CVE-2023-44487', service: 'HTTP/2', version: 'Protocols', severity: 'HIGH', exploitability: 7.5 },
  { cveId: 'CVE-2024-3094', service: 'xz-utils', version: '5.6.0', severity: 'CRITICAL', exploitability: 10.0 },
  { cveId: 'CVE-2023-38545', service: 'curl', version: '8.3.0', severity: 'HIGH', exploitability: 8.1 },
];

const VulnHub: React.FC = () => {
  const [selectedVuln, setSelectedVuln] = useState<Vulnerability | null>(null);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleInspect = async (vuln: Vulnerability) => {
    setSelectedVuln(vuln);
    setLoading(true);
    setAnalysis(null);
    try {
      const result = await analyzeVulnerability(vuln);
      setAnalysis(result);
    } catch (e) {
      setAnalysis("Error retrieving vulnerability data.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 space-y-8 animate-in slide-in-from-right-4 duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold">Vulnerability Hub</h2>
          <p className="text-slate-400 mt-1">Automated CVE matching and AI-assisted patching strategies.</p>
        </div>
        <div className="bg-blue-500/10 border border-blue-500/30 px-4 py-2 rounded-xl flex items-center space-x-2">
          <i className="fa-solid fa-circle-check text-blue-400 text-xs"></i>
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">NVD DATABASE SYNCED</span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4">Unresolved CVEs</h3>
          {MOCK_VULNS.map((v) => (
            <div 
              key={v.cveId}
              onClick={() => handleInspect(v)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer group ${
                selectedVuln?.cveId === v.cveId 
                ? 'bg-blue-500/10 border-blue-500/50' 
                : 'bg-slate-900/50 border-slate-800 hover:border-slate-600'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <span className={`text-[10px] font-black px-2 py-0.5 rounded ${
                  v.severity === 'CRITICAL' ? 'bg-red-500 text-white' : 'bg-orange-500 text-white'
                }`}>
                  {v.severity}
                </span>
                <span className="text-[10px] mono text-slate-500">CVSS {v.exploitability}</span>
              </div>
              <h4 className="font-bold text-slate-200 group-hover:text-blue-400 transition-colors">{v.cveId}</h4>
              <p className="text-xs text-slate-500 mt-1">{v.service} @ {v.version}</p>
            </div>
          ))}
          
          <button className="w-full py-4 border-2 border-dashed border-slate-800 rounded-2xl text-slate-600 hover:text-slate-400 hover:border-slate-600 transition-all text-sm font-bold">
            + SCAN CUSTOM ASSET
          </button>
        </div>

        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden glass flex flex-col min-h-[500px]">
          {selectedVuln ? (
            <div className="p-8 space-y-6 flex-1 flex flex-col">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 border border-blue-500/30">
                    <i className="fa-solid fa-microscope text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{selectedVuln.cveId} Detail</h3>
                    <p className="text-sm text-slate-500">Service: {selectedVuln.service}</p>
                  </div>
                </div>
                <button className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center space-x-2">
                   <i className="fa-solid fa-file-export"></i>
                   <span>EXPORT GRC REPORT</span>
                </button>
              </div>

              <div className="flex-1 bg-slate-950/50 rounded-2xl border border-slate-800 p-6 overflow-y-auto max-h-[400px]">
                {loading ? (
                  <div className="h-full flex flex-col items-center justify-center space-y-4">
                    <div className="w-8 h-8 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
                    <p className="text-xs font-mono text-blue-400 animate-pulse">GENERATING REMEDIATION PATH...</p>
                  </div>
                ) : (
                  <div className="prose prose-invert prose-blue max-w-none text-sm leading-relaxed whitespace-pre-wrap">
                    {analysis}
                  </div>
                )}
              </div>
              
              <div className="pt-4 flex space-x-3">
                <button className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition-all">
                  DEPLOY PATCH VIA ANSIBLE
                </button>
                <button className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 rounded-xl transition-all">
                  IGNORE / RISK ACCEPTANCE
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-12 space-y-4 opacity-40">
              <i className="fa-solid fa-shield-halved text-6xl text-blue-500"></i>
              <div>
                <h3 className="text-lg font-bold">Select a Vulnerability</h3>
                <p className="text-sm max-w-xs mt-2">Pick a CVE from the list to start deep analysis and remediation generation.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VulnHub;
