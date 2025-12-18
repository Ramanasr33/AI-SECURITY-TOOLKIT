
export enum ToolView {
  DASHBOARD = 'DASHBOARD',
  LOG_ANALYZER = 'LOG_ANALYZER',
  INTEL_HUB = 'INTEL_HUB',
  MONITORING = 'MONITORING',
  VULN_HUB = 'VULN_HUB',
  PENTEST = 'PENTEST'
}

export interface SecurityAlert {
  id: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  source: string;
  timestamp: string;
  status: 'new' | 'investigating' | 'resolved';
}

export interface AIAnalysisResult {
  summary: string;
  threatLevel: number;
  indicators: string[];
  remediation: string;
  attackVector: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
  isThinking?: boolean;
}

export interface Vulnerability {
  cveId: string;
  service: string;
  version: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  exploitability: number;
}

export interface PentestSuggestion {
  scenario: string;
  technique: string;
  mitigation: string;
  complexity: 'Low' | 'Medium' | 'High';
}
