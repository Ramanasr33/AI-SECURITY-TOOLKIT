
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { AIAnalysisResult, SecurityAlert, Vulnerability, PentestSuggestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeLog = async (logContent: string): Promise<AIAnalysisResult> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze the following security log and provide a structured JSON assessment: 
    
    LOG CONTENT:
    ${logContent}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          threatLevel: { type: Type.NUMBER },
          indicators: { type: Type.ARRAY, items: { type: Type.STRING } },
          attackVector: { type: Type.STRING },
          remediation: { type: Type.STRING }
        },
        required: ["summary", "threatLevel", "indicators", "attackVector", "remediation"]
      }
    }
  });
  return JSON.parse(response.text || '{}');
};

export const getAlertRemediation = async (alert: SecurityAlert): Promise<string> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Tier 3 Responder analysis for: ${alert.title} from ${alert.source}.`,
    config: { systemInstruction: "Provide technical containment and prevention plans." }
  });
  return response.text || "";
};

export const generatePentestScenarios = async (target: string): Promise<PentestSuggestion[]> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate 3 advanced pentesting scenarios for the target: ${target}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            scenario: { type: Type.STRING },
            technique: { type: Type.STRING },
            mitigation: { type: Type.STRING },
            complexity: { type: Type.STRING, enum: ["Low", "Medium", "High"] }
          },
          required: ["scenario", "technique", "mitigation", "complexity"]
        }
      }
    }
  });
  return JSON.parse(response.text || '[]');
};

export const analyzeVulnerability = async (vuln: Vulnerability): Promise<string> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `CVE Analysis for ${vuln.cveId}.`,
    config: { systemInstruction: "Provide high-level enterprise risk summary." }
  });
  return response.text || "";
};

export const queryThreatIntel = async (query: string, history: any[]): Promise<string> => {
  const chat = ai.chats.create({ model: 'gemini-3-pro-preview' });
  const response = await chat.sendMessage({ message: query });
  return response.text || "";
};
