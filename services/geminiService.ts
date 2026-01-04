
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getLogisticsAdvice = async (query: string, shipments: any[]) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The following is a list of active shipments in the Odimelinks logistics network: ${JSON.stringify(shipments)}. 
    User Question: ${query}. 
    Please provide brief, professional logistics advice or status updates. 
    Use your internal tools to check for real-time global traffic, port delays, or weather conditions if relevant to the routes.`,
    config: {
      systemInstruction: "You are the Odimelinks AI Assistant. You help logistics managers optimize routes, track packages, and resolve delays. Be concise, data-driven, and prioritize efficiency. If Google Search is used, summarize findings into actionable logistics advice.",
      tools: [{ googleSearch: {} }],
      temperature: 0.7,
    }
  });

  // Extract URLs from grounding metadata if available for transparency
  const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  const sources = chunks.map((c: any) => c.web?.uri).filter(Boolean);
  
  let text = response.text || "I couldn't process that request.";
  if (sources.length > 0) {
    text += "\n\n**Sources:**\n" + Array.from(new Set(sources)).slice(0, 3).map(url => `- ${url}`).join('\n');
  }

  return text;
};

export const optimizeRoute = async (shipmentId: string, currentDetails: any) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze the current route for Shipment ${shipmentId}: ${JSON.stringify(currentDetails)}. 
    Check current global events, weather at destination/origin, and known shipping lane congestion. 
    Suggest 2-3 optimization strategies or alternative routes.`,
    config: {
      systemInstruction: "You are a logistics routing expert. Provide high-impact optimization suggestions using real-time search data.",
      tools: [{ googleSearch: {} }],
      temperature: 0.4,
    }
  });
  return response.text;
};

export const analyzeShipmentSafety = async (shipmentId: string, details: any) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze the safety and risk for Shipment ${shipmentId}: ${JSON.stringify(details)}. Provide a risk score (0-100) and brief justification.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          riskScore: { type: Type.NUMBER },
          justification: { type: Type.STRING },
          recommendations: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["riskScore", "justification", "recommendations"]
      }
    }
  });
  return JSON.parse(response.text || '{}');
};
