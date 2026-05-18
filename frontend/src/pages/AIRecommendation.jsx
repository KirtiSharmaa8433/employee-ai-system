import { useState } from "react";
import API from "../api";

function AIRecommendation() {
  const [recommendation, setRecommendation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateAI = async () => {
    try {
      setLoading(true);
      setError("");
      setRecommendation("");

      const res = await API.post("/api/ai/recommend");
      setRecommendation(res.data.recommendation);
    } catch (error) {
      setError(error.response?.data?.message || "AI recommendation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container ai-page">
      <div className="hero-panel">
        <div>
          <p className="eyebrow">AI HR Intelligence</p>
          <h2>Smart employee insights for promotion, ranking, training, and feedback.</h2>
          <p className="hero-copy">
            Generate professional HR recommendations for your workforce using an OpenAI/OpenRouter compatible backend. Review rankings, promotion candidates, development suggestions, and tailored feedback—all in one place.
          </p>
        </div>
        <button className="primary-button" onClick={generateAI} disabled={loading}>
          {loading ? "Generating recommendations..." : "Generate AI Insights"}
        </button>
      </div>

      <div className="feature-grid">
        <div className="feature-card">
          <h3>Promotion Recommendation</h3>
          <p>Identify top performers ready for the next level.</p>
        </div>
        <div className="feature-card">
          <h3>Employee Ranking</h3>
          <p>Rank employees with performance, skills, and experience metrics.</p>
        </div>
        <div className="feature-card">
          <h3>Training Suggestions</h3>
          <p>Pinpoint skill gaps and recommend targeted development paths.</p>
        </div>
        <div className="feature-card">
          <h3>Feedback Generation</h3>
          <p>Produce constructive, actionable feedback for every employee.</p>
        </div>
      </div>

      <div className="test-case-panel">
        <h3>Sample AI Use Cases</h3>
        <ul>
          <li>High-performance employee: Promotion suggestion</li>
          <li>Low-score employee: Improvement feedback</li>
          <li>Employees missing critical skills: Training recommendation</li>
          <li>Multiple employees: Ranked HR recommendations</li>
        </ul>
      </div>

      {error && <div className="alert error">{error}</div>}

      {recommendation && (
        <div className="ai-result-card">
          <h3>AI Recommendation Output</h3>
          <pre className="ai-box">{recommendation}</pre>
        </div>
      )}
    </div>
  );
}

export default AIRecommendation;