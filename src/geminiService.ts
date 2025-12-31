
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const optimizeResumeContent = async (content: string, field: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are an expert ATS (Applicant Tracking System) optimizer and professional resume writer. 
      Refine the following ${field} to be more professional, impactful, and include industry-relevant action verbs. 
      Keep it concise and output ONLY the improved text, no preamble.
      
      Original content:
      "${content}"`,
    });
    return response.text || content;
  } catch (error) {
    console.error('Error optimizing content:', error);
    return content;
  }
};
