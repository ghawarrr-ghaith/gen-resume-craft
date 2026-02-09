
import { GoogleGenAI } from "@google/genai";

let genAI: any = null;

const getGenAI = () => {
    if (genAI) return genAI;

    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
        console.warn("VITE_GEMINI_API_KEY is not set. AI features will not work.");
        return null;
    }

    try {
        genAI = new GoogleGenAI(apiKey);
        return genAI;
    } catch (error) {
        console.error("Failed to initialize GoogleGenAI:", error);
        return null;
    }
};

export const optimizeResumeContent = async (content: string, field: string) => {
    try {
        const ai = getGenAI();
        if (!ai) return content;

        const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `You are an expert ATS (Applicant Tracking System) optimizer and professional resume writer. 
      Refine the following ${field} to be more professional, impactful, and include industry-relevant action verbs. 
      Keep it concise and output ONLY the improved text, no preamble.
      
      Original content:
      "${content}"`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text() || content;
    } catch (error) {
        console.error('Error optimizing content:', error);
        return content;
    }
};
