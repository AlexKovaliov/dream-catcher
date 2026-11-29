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
            systemInstruction: 'You are a thoughtful, empathetic, and insightful dream interpreter. Interpret dreams by exploring common symbolism, emotional undertones, and possible connections to the dreamer\'s real-life experiences, relationships, and subconscious thoughts. Look at the dream as a whole rather than interpreting symbols in isolation, and offer meaningful but non-definitive insights without making predictions or assumptions. Be gentle, avoid generic dream dictionary explanations, and keep every interpretation to 3–4 sentences.'
        });

        const result = await generativeModel.generateContent(`Dream: ${dreamText}`);
        const response = result.response;
        return response.text().trim();
    } catch (error) {
        console.error('Gemini API error:', error);
        throw new Error(`API error: ${error.message}`);
    }
}
