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

    const prompt = `
You are an HR analytics AI assistant.

Analyze the following employee data and generate:
1. Promotion Recommendation
2. Employee Ranking
3. Training Suggestions
4. AI Feedback Generation

Employee Data:
${JSON.stringify(employees, null, 2)}

Rules:
- Give clear and simple output.
- Rank employees based on performance score, skills, and experience.
- Suggest promotion for high performance employees.
- Suggest training for low score or missing skills.
- Give final HR recommendation.
`;

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an expert HR performance analytics assistant."
          },
          {
            role: "user",
            content: prompt
          }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:5000",
          "X-Title": "Employee AI System"
        }
      }
    );

    const aiText = response.data.choices[0].message.content;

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