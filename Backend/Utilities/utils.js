const nodeMailer = require("nodemailer");
const crypto = require("crypto");
const { OpenAI } = require("openai");
const { HfInference } = require("@huggingface/inference");

module.exports.generateRandomString = () => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    const charactersLength = characters.length;
    for (let i = 0; i < 10; i++) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
}

module.exports.generateHash = (token = null) => {
    const rawToken = token ? token : crypto.randomBytes(32).toString("hex");
    const hashToken = crypto.createHash("sha256").update(rawToken).digest("hex");
    const expiresAt = Date.now() + 24 * 60 * 60 * 1000;
    return { rawToken, hashToken, expiresAt }
}



module.exports.transporter = nodeMailer.createTransport({
    host: process.env.SMTP_HOST,
    port: 587,
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
})

module.exports.generateSuggestions = async (title, description) => {
    try {

        const client = new OpenAI({
            baseURL: process.env.OpenAI_BASE_URL,
            apiKey: process.env.HF_TOKEN
        });

        const prompt = `
                You are an IT helpdesk assistant.
                Analyze the ticket and return JSON with suggestions (array) with id and description field.

                Ticket Title:
                ${title}

                Ticket Description:
                ${description}

                Return only JSON.
`;

        const completion = await client.chat.completions.create({
            model: process.env.suggestionModel,
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.3
        });

        const content = completion.choices[0].message.content;

        return JSON.parse(content);
    } catch (error) {
        throw error;
    }
}

module.exports.generateEmbedding = async (text) => {
    try {

        const hf = new HfInference(process.env.HF_TOKEN);
        const embedding = await hf.featureExtraction({
            model: process.env.embeddingModel,
            inputs: text
        });

        return embedding;
    } catch (error) {
        throw error
    }
};