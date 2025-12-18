
import React, { useState } from 'react';
import { analyzeLog } from '../services/geminiService';
import { AIAnalysisResult } from '../types';

const LogAnalyzer: React.FC = () => {
  const [logInput, setLogInput] = useState('');
  const [result, setResult] = useState<AIAnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!logInput.trim()) return;
    setIsLoading(true);
    setError(null);
    try {
      const analysis = await analyzeLog(logInput);
      setResult(analysis);
    } catch (err) {
      setError('Analysis failed. Check your API key or log format.');
    } finally {
      setIsLoading(false);
    }
  };

  const clear = () => {
    setLogInput('');
    setResult(null);
    setError(null);
  };

  return (
    <div className="p-8 space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <header>
        <h2 className="text-3xl font-bold">Log Intelligence Engine</h2>
        <p className="text-slate-400 mt-1">Paste system or application logs for instant AI threat mapping.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden focus-within:border-emerald-500/50 transition-colors">
            <div className="bg-slate-950 px-4 py-2 border-b border-slate-800 flex justify-between items-center">
              <span className="text-xs font-mono text-slate-500">PASTE RAW LOGS BELOW</span>
              <button onClick={clear} className="text-xs text-slate-500 hover:text-slate-300 transition-colors">CLEAR</button>
            </div>
            <textarea
              className="w-full h-80 bg-transparent p-6 font-mono text-sm text-emerald-500 focus:outline-none resize-none"
              placeholder="Feb 12 10:22:15 kernel: [4.823] drop: in:eth0 out: src:192.168.1.50 dst:1.1.1.1 proto:tcp..."
              value={logInput}
              onChange={(e) => setLogInput(e.target.value)}
            />
          </div>
          <button
            onClick={handleAnalyze}
            disabled={isLoading || !logInput}
            className={`w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center space-x-3 ${
              isLoading ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-500 text-white glow-emerald'
            }`}
          >
            {isLoading ? (
              <>
                <i className="fa-solid fa-circle-notch animate-spin"></i>
                <span>ANALYZING WITH GEMINI...</span>
              </>
            ) : (
              <>
                <i className="fa-solid fa-wand-magic-sparkles"></i>
                <span>START LOG AUDIT</span>
              </>
            )}
          </button>
          {error && <p className="text-red-400 text-sm font-medium text-center">{error}</p>}
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 glass min-h-[400px] flex flex-col">
          {result ? (
            <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-emerald-400 text-xs font-bold uppercase tracking-widest mb-1">Assessment Report</h3>
                  <h4 className="text-xl font-bold">{result.attackVector}</h4>
                </div>
                <div className="text-right">
                  <p className="text-slate-500 text-[10px] font-bold uppercase mb-1">Threat Score</p>
                  <div className={`text-2xl font-black ${result.threatLevel > 7 ? 'text-red-500' : result.threatLevel > 4 ? 'text-orange-400' : 'text-emerald-400'}`}>
                    {result.threatLevel}/10
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-800/40 rounded-xl border border-slate-700">
                <p className="text-sm text-slate-200 leading-relaxed italic">"{result.summary}"</p>
              </div>

              <div>
                <h5 className="text-xs font-bold text-slate-500 uppercase mb-3">Detected Indicators</h5>
                <div className="flex flex-wrap gap-2">
                  {result.indicators.map((ioc, idx) => (
                    <span key={idx} className="bg-slate-950 px-3 py-1 rounded-full text-xs font-mono border border-slate-800 text-emerald-400">
                      {ioc}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="text-xs font-bold text-slate-500 uppercase mb-3">Remediation Steps</h5>
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-sm font-mono text-emerald-100 whitespace-pre-wrap">
                  {result.remediation}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-600 text-center space-y-4">
              <i className="fa-solid fa-microchip text-5xl opacity-20"></i>
              <div>
                <p className="font-semibold uppercase text-xs tracking-widest">Awaiting Telemetry</p>
                <p className="text-sm mt-1 max-w-xs">Input your log data to generate an automated security audit report.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LogAnalyzer;
