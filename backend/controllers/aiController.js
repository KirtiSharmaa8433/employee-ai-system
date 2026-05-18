const axios = require("axios");
const Employee = require("../models/Employee");

exports.generateRecommendation = async (req, res, next) => {
  try {
    const employees = await Employee.find();

    if (!employees || employees.length === 0) {
      return res.status(404).json({
        message: "No employees found. Please add employees first."
      });
    }

    const prompt = `You are an HR analytics AI assistant.

Analyze the following employee data and return a structured recommendation with the following sections:
1. Promotion Recommendation
2. Employee Ranking
3. Training Suggestions
4. AI Feedback Generation

Employee Data:
${JSON.stringify(employees, null, 2)}

Rules:
- Keep recommendations actionable and business-friendly.
- Rank employees by performance score, skills, experience, and growth potential.
- Recommend promotion candidates for top performers.
- Suggest training paths for employees with low scores or missing skills.
- Provide clear feedback for each employee where relevant.
- Format output with headings for each section.
`;

    const apiKey = process.env.OPENAI_API_KEY || process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        message:
          "AI API key is not configured. Set OPENAI_API_KEY or OPENROUTER_API_KEY in the backend .env file."
      });
    }

    const useOpenAI = Boolean(process.env.OPENAI_API_KEY);
    const apiUrl = useOpenAI
      ? "https://api.openai.com/v1/chat/completions"
      : "https://openrouter.ai/api/v1/chat/completions";
    const model =
      process.env.OPENAI_MODEL ||
      process.env.OPENROUTER_MODEL ||
      (useOpenAI ? "gpt-3.5-turbo" : "openai/gpt-3.5-turbo");

    const headers = {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    };

    if (!useOpenAI) {
      headers["HTTP-Referer"] = "http://localhost:5000";
      headers["X-Title"] = "Employee AI System";
    }

    const response = await axios.post(
      apiUrl,
      {
        model,
        messages: [
          {
            role: "system",
            content: "You are an expert HR performance analytics assistant."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.2,
        max_tokens: 900
      },
      {
        headers
      }
    );

    const aiText =
      response.data?.choices?.[0]?.message?.content ||
      response.data?.choices?.[0]?.text ||
      "No recommendation returned from AI.";

    res.status(200).json({
      message: "AI recommendation generated successfully",
      recommendation: aiText
    });
  } catch (error) {
    console.error("AI API Error:", error.response?.data || error.message);

    res.status(error.response?.status || 500).json({
      message:
        error.response?.data?.error?.message ||
        error.response?.data?.message ||
        error.message ||
        "AI recommendation failed"
    });
  }
};