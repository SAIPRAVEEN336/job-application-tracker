
import { GoogleGenAI } from "@google/genai";
import { Job } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateCoverLetter = async (job: Job): Promise<string> => {
    const prompt = `
        Based on the following job description, write a professional and concise cover letter.
        The tone should be enthusiastic and confident. The cover letter should highlight how a candidate's skills could align with the role's requirements, even without specific details about the candidate.
        Structure it in three short paragraphs.

        Job Title: ${job.title}
        Company: ${job.company}
        
        Job Description:
        ${job.description}

        Responsibilities:
        ${job.responsibilities.join(', ')}

        Qualifications:
        ${job.qualifications.join(', ')}
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                temperature: 0.7,
                topP: 1,
                topK: 32,
            }
        });
        
        if (response.text) {
            return response.text;
        } else {
            throw new Error("Received an empty response from the AI.");
        }
    } catch (error) {
        console.error("Error generating cover letter with Gemini API:", error);
        throw new Error("Failed to communicate with the AI service. Please check your API key and try again.");
    }
};
