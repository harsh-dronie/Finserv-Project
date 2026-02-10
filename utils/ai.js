const axios = require('axios');

/**
 * @param {string} question
 * @returns {Promise<string>}
 */
const askAI = async (question) => {
const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        throw new Error("GEMINI_API_KEY is not defined");
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const payload = {
        contents: [{
            parts: [{
                text: `Answer the following question in exactly one word. Trim all punctuation and return only the word: ${question}`
            }]
        }]
    };

    try {
        const response = await axios.post(url, payload);
        const text = response.data.candidates[0].content.parts[0].text;

        const cleanText = text.replace(/[^\w\s]|_/g, "").replace(/\s+/g, " ").trim().split(" ")[0];

        return cleanText;
    } catch (error) {
        console.error("AI Service Error:", error.response?.data || error.message);
        throw new Error("AI service unavailable");
    }
};

module.exports = askAI;
