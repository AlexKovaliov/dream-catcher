import {GoogleGenerativeAI} from '@google/generative-ai';

const gemini = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Call Gemini API for dream interpretation
export async function getDreamInterpretation(dreamText) {

    if (!process.env.GEMINI_API_KEY) {
        throw new Error('Server misconfigured: GEMINI_API_KEY is missing');
    }

    // Free tier (AI Studio): gemini-2.5-flash-lite is closed to new keys
    const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

    try {
        const generativeModel = gemini.getGenerativeModel({
            model: model,
            systemInstruction: 'You are a thoughtful dream interpreter. Be insightful but gentle, and consider common dream symbolism. Keep your interpretation to 2-3 paragraphs.'
        });

        const result = await generativeModel.generateContent(`Dream: ${dreamText}`);
        const response = result.response;
        return response.text().trim();
    } catch (error) {
        console.error('Gemini API error:', error);
        throw new Error(`API error: ${error.message}`);
    }
}
