const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.summarizeNote = async (req, res) => {
  const { content } = req.body;

  if (!content) {
    return res.status(400).json({
      message: "Content is required",
    });
  }

  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-3.6-flash",
    });

    const prompt = `
You are an AI assistant for a notes management application.

Analyze the following note and create a useful study summary.

Return ONLY valid JSON in this exact format:

{
  "summary": "A concise summary of the note",
  "keyPoints": [
    "Important point 1",
    "Important point 2",
    "Important point 3"
  ],
  "revisionQuestions": [
    "Question 1",
    "Question 2",
    "Question 3"
  ]
}

Note:
${content}
`;

    const result = await model.generateContent(prompt);
    const response = result.response.text();

    const cleanedResponse = response
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const aiResult = JSON.parse(cleanedResponse);

    res.json(aiResult);
  } catch (err) {
    console.error("Gemini API Error:", err);

    res.status(500).json({
      message: "Failed to generate AI summary",
      error: err.message,
    });
  }
};
