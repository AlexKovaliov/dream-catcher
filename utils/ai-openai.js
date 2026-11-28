import OpenAI from 'openai';

function getOpenAIClient() {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
        throw new Error('Server misconfigured: OPENAI_API_KEY is missing');
    }
    return new OpenAI({apiKey});
}

// Call OpenAI API for dream interpretation
export async function getDreamInterpretation(dreamText) {
    const openai = getOpenAIClient();
    const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';

    try {
        const message = await openai.chat.completions.create({
            model,
            max_tokens: 512,
            messages: [
                {
                    role: 'system',
                    content: 'You are a thoughtful dream interpreter. Be insightful but gentle, and consider common dream symbolism. Keep your interpretation to 2-3 paragraphs.'
                },
                {
                    role: 'user',
                    content: `Dream: ${dreamText}`
                }
            ]
        });
        return message.choices[0].message.content.trim();
    } catch (error) {
        console.error('OpenAI API error:', error);
        throw new Error(`API error: ${error.message}`);
    }
}
