import { GoogleGenAI, Type } from "@google/genai";
import { Question } from "../types";

// This service demonstrates how the backend would utilize Gemini to generate 
// dynamic questions based on the student's current level and subject.

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // In a real app, ensure API_KEY is present
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async generateQuestions(topic: string, count: number): Promise<Question[]> {
    if (!process.env.API_KEY) {
      console.warn("No API Key found, returning mock data if this were a real call.");
      return []; 
    }

    const prompt = `Generate ${count} multiple choice questions for a 5th grade student about ${topic}.`;
    
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        id: { type: Type.INTEGER },
                        text: { type: Type.STRING },
                        options: { 
                            type: Type.ARRAY,
                            items: { type: Type.STRING }
                        },
                        correctAnswer: { type: Type.STRING }
                    }
                }
            }
        }
      });
      
      const data = JSON.parse(response.text || '[]');
      return data as Question[];
    } catch (error) {
      console.error("Failed to generate questions", error);
      return [];
    }
  }
}

export const geminiService = new GeminiService();