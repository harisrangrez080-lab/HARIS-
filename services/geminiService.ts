
import { GoogleGenAI } from "@google/genai";
import { Language, Service } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getGroundedServiceInfo(serviceName: string, userLat?: number, userLng?: number, lang: Language = 'en') {
  if (!process.env.GEMINI_API_KEY) return { text: "AI features temporarily unavailable.", sources: [] };
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ role: 'user', parts: [{ text: `Find information for ${serviceName} services near Bengaluru. Focus on official requirements and portals. Response language: ${lang}.` }] }],
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: {
          retrievalConfig: {
            latLng: {
              latitude: userLat || 12.9716,
              longitude: userLng || 77.5946
            }
          }
        }
      },
    });

    const text = response.text || "Requirements available at center.";
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.map((chunk: any) => {
        if (chunk.maps) return { title: chunk.maps.title || 'Maps', uri: chunk.maps.uri };
        if (chunk.web) return { title: chunk.web.title || 'Official', uri: chunk.web.uri };
        return null;
      }).filter((s: any) => s !== null) || [];
    return { text, sources };
  } catch (e) {
    console.error("Grounded Info Error:", e);
    return { text: `Documentation for ${serviceName} requires Aadhaar and proof of address.`, sources: [{ title: 'Gov Portal', uri: 'https://karnatakaone.gov.in/' }] };
  }
}

export async function getChatResponse(history: any[], message: string) {
  try {
    if (!process.env.GEMINI_API_KEY) return "AI features temporarily unavailable.";
    
    const response = await ai.models.generateContent({ 
      model: 'gemini-3-flash-preview',
      contents: [{ role: 'user', parts: [{ text: message }] }],
      config: {
        systemInstruction: 'You are Mitra, an expert assistant for the Indian City e-Seva QMS system. Help citizens with queue, documents, and navigation.' 
      }
    });
    return response.text || "I'm sorry, I couldn't process that.";
  } catch (e) { 
    console.error("Chat Error:", e);
    return "Connectivity issue. Please check your network."; 
  }
}
