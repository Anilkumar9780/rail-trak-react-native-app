import { GoogleGenAI } from "@google/genai";

// Ensure the API key is set in your environment
const apiKey = process.env.API_KEY || ''; 

// We handle the case where the key might be missing gracefully in the UI
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const getTravelAdvice = async (query: string): Promise<string> => {
  if (!ai) {
    return "AI Assistant is not configured. Please add an API_KEY to your environment.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a helpful railway travel assistant for Indian Railways. 
      Answer the following user query briefly and professionally. 
      If the user asks about generic rules (like cancellation, luggage, refunds), provide accurate IRCTC summaries.
      
      User Query: ${query}`,
    });

    return response.text || "Sorry, I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "An error occurred while contacting the travel assistant.";
  }
};
