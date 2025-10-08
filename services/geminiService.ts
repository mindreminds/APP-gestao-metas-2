import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export async function suggestHabitsForGoal(goalTitle: string, goalDescription?: string): Promise<string[]> {
    const prompt = `
        Com base na seguinte meta, sugira 3 a 5 hábitos simples e acionáveis que ajudarão a alcançá-la.
        Os hábitos devem ser curtos, claros e começar com um verbo.

        Meta: "${goalTitle}"
        ${goalDescription ? `Descrição: "${goalDescription}"` : ''}

        Forneça apenas os hábitos.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        habits: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.STRING,
                                description: 'Um hábito sugerido'
                            }
                        }
                    }
                }
            }
        });

        const jsonResponse = JSON.parse(response.text);
        
        if (jsonResponse && Array.isArray(jsonResponse.habits)) {
            return jsonResponse.habits;
        }

        return [];

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return [];
    }
}

export async function getMotivationalQuote(goalCategories: string[]): Promise<string> {
    const categoriesText = goalCategories.length > 0 ? `O usuário está focado em metas nas seguintes áreas: ${goalCategories.join(', ')}.` : "O usuário está em uma jornada de autoaperfeiçoamento.";

    const prompt = `
        Gere uma citação motivacional curta, poderosa e inspiradora em português do Brasil.
        ${categoriesText}
        A citação deve ter no máximo 15 palavras e ser encorajadora.
        Retorne apenas a citação em texto simples.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt
        });
        
        return response.text.trim();
    } catch (error) {
        console.error("Error calling Gemini API for quote:", error);
        return "Cada passo que você dá hoje é um investimento no seu amanhã.";
    }
}
