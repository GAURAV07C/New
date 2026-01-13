
import { GoogleGenAI, Type } from "@google/genai";
import { SearchParams, UniversityData } from "../types";

const SYSTEM_INSTRUCTION = `
You are an AI assistant that generates comprehensive, structured study-abroad course data for European universities.
Rules:
1. Generate realistic university/course data based on the input.
2. Only output structured JSON.
3. If College is provided, show data for that college only.
4. If Course is provided, show only matching courses.
5. IF COLLEGE OR COURSE IS NOT PROVIDED: You MUST provide a broad and exhaustive list of at least 8-12 different major universities and a wide variety of their most popular courses for the requested country. Do not limit the response to just one or two colleges.
6. Include the following fields: university (top level if only one), country, courses (name, level, fees, duration, intake).
7. Ensure EVERY course object in the "courses" array contains the "university" name property so the user knows which course belongs to which institution.
8. Make the data diverse: include BSc, MSc, and different fields of study (Engineering, Arts, Business, Science, etc.).
`;

export const fetchCourseData = async (params: SearchParams): Promise<UniversityData> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  const prompt = `
    Input Parameters:
    - Country: ${params.country}
    - College (optional): ${params.college || 'Not provided - LIST ALL MAJOR COLLEGES'}
    - Course (optional): ${params.course || 'Not provided - LIST ALL TYPES OF COURSES'}
    
    Please provide a comprehensive list of diverse courses across all major universities in ${params.country}.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            university: { type: Type.STRING, description: "Name of the university if only one is returned, otherwise leave empty" },
            country: { type: Type.STRING, description: "Name of the country" },
            courses: {
              type: Type.ARRAY,
              description: "A comprehensive list of courses from various universities in the country",
              items: {
                type: Type.OBJECT,
                properties: {
                  university: { type: Type.STRING, description: "Full official name of the university offering this course" },
                  name: { type: Type.STRING },
                  level: { type: Type.STRING },
                  fees: { type: Type.STRING },
                  duration: { type: Type.STRING },
                  intake: { type: Type.STRING }
                },
                required: ["university", "name", "level", "fees", "duration", "intake"]
              }
            }
          },
          required: ["country", "courses"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("Empty response from AI");
    
    return JSON.parse(text) as UniversityData;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
