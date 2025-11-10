
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT, KNOWLEDGE_BASE } from '../constants/prompts';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export async function getChatbotResponse(userQuestion: string): Promise<string> {
  try {
    const fullPrompt = `
      ${SYSTEM_PROMPT}
      
      ${KNOWLEDGE_BASE}
      
      ---
      
      Domanda dell'utente: "${userQuestion}"
      
      Risposta:
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: fullPrompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        return `Mi dispiace, si è verificato un errore tecnico: ${error.message}. Riprova più tardi.`;
    }
    return "Mi dispiace, si è verificato un errore sconosciuto. Riprova più tardi.";
  }
}
