require('dotenv').config();
const express = require('express');
const getFibonacci = require('./utils/fibonacci');
const filterPrimes = require('./utils/prime');
const getLCM = require('./utils/lcm');
const getHCF = require('./utils/hcf');
const askAI = require('./utils/ai');

const app = express();
const PORT = process.env.PORT || 3000;
const OFFICIAL_EMAIL = process.env.OFFICIAL_EMAIL;

app.use(express.json());

// Global error handler for JSON parsing issues
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ is_success: false, error: "Invalid JSON body" });
    }
    next();
});

// GET /health
app.get('/health', (req, res) => {
    res.status(200).json({
        is_success: true,
        official_email: OFFICIAL_EMAIL || "EMAIL_NOT_SET"
    });
});

// POST /bfhl
app.post('/bfhl', async (req, res) => {
    try {
        const body = req.body;

        // Validation: Body must be an object and not null
        if (!body || typeof body !== 'object' || Array.isArray(body)) {
            return res.status(400).json({ is_success: false, error: "Body must be a JSON object" });
        }

        const keys = Object.keys(body);

        // Validation: Exactly one key allowed
        if (keys.length !== 1) {
            return res.status(400).json({ is_success: false, error: "Request body must contain exactly one key" });
        }

        const key = keys[0];
        const value = body[key];
        let result;

        switch (key) {
            case 'fibonacci':
                if (typeof value !== 'number' || !Number.isInteger(value)) {
                    return res.status(400).json({ is_success: false, error: "fibonacci value must be an integer" });
                }
                result = getFibonacci(value);
                break;

            case 'prime':
                if (!Array.isArray(value) || !value.every(item => typeof item === 'number')) {
                    return res.status(400).json({ is_success: false, error: "prime value must be an array of numbers" });
                }
                result = filterPrimes(value);
                break;

            case 'lcm':
                if (!Array.isArray(value) || value.length === 0 || !value.every(item => typeof item === 'number')) {
                    return res.status(400).json({ is_success: false, error: "lcm value must be a non-empty array of numbers" });
                }
                result = getLCM(value);
                break;

            case 'hcf':
                if (!Array.isArray(value) || value.length === 0 || !value.every(item => typeof item === 'number')) {
                    return res.status(400).json({ is_success: false, error: "hcf value must be a non-empty array of numbers" });
                }
                result = getHCF(value);
                break;

            case 'AI':
                if (typeof value !== 'string' || value.trim() === "") {
                    return res.status(400).json({ is_success: false, error: "AI value must be a non-empty string" });
                }
                try {
                    result = await askAI(value);
                } catch (aiError) {
                    return res.status(500).json({
                        is_success: false,
                        error: "AI service unavailable"
                    });
                }
                break;

            default:
                return res.status(400).json({ is_success: false, error: `Invalid key: ${key}` });
        }

        return res.status(200).json({
            is_success: true,
            official_email: OFFICIAL_EMAIL,
            data: result
        });

    } catch (error) {
        console.error("Server Error:", error);
        return res.status(500).json({ is_success: false, error: "Internal server error" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
