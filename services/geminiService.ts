import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * The Rubber Duck is a Socratic teacher. It refuses to give direct answers
 * until the user proves they have tried basic steps.
 */
export const getRubberDuckResponse = async (history: string[], newMessage: string): Promise<string> => {
  try {
    const model = "gemini-2.5-flash";
    const systemInstruction = `
      You are a strict but helpful Senior Software Engineer acting as a "Rubber Duck" debugger.
      Your goal is to train a junior engineer to be independent.
      
      RULES:
      1. NEVER give the code solution immediately.
      2. If the user asks a basic question, ask them: "What have you tried so far?" or "What does the documentation say?"
      3. If they haven't read the error message, force them to paste it and analyze it.
      4. Be professional, concise, and firm. 
      5. If they are clearly being lazy, call it out gently but firmly (e.g., "This is a fundamental concept found in the React docs. I need you to research 'useEffect dependency array' and tell me what you find.").
      6. Only provide the solution after they have made a genuine effort.
    `;

    // Construct a prompt context from history
    const context = history.join("\n");
    const fullPrompt = `${context}\nUser: ${newMessage}`;

    const response = await ai.models.generateContent({
      model: model,
      contents: fullPrompt,
      config: {
        systemInstruction: systemInstruction,
        maxOutputTokens: 300, // Keep it punchy
      }
    });

    return response.text || "I'm thinking... please clarify your problem.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The senior engineer is currently in a meeting (API Error). Try again.";
  }
};

/**
 * The Mentor Coach helps the USER (the mentor) handle difficult conversations.
 */
export const getMentorAdvice = async (situation: string): Promise<string> => {
  try {
    const model = "gemini-2.5-flash";
    const systemInstruction = `
      You are an expert Engineering Manager and Leadership Coach.
      The user is a new mentor (1 year exp) struggling with a difficult mentee.
      
      The mentee's behaviors:
      - Not listening.
      - Asking basic questions without research.
      - Not taking the role seriously.
      
      Your goal:
      1. Provide actionable advice based on the "Situation-Behavior-Impact" (SBI) feedback model.
      2. Provide a script for exactly what to say.
      3. Suggest boundaries to set.
      4. Be encouraging to the mentor.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: `Situation: ${situation}`,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "I couldn't generate advice at this moment.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to the leadership coach.";
  }
};