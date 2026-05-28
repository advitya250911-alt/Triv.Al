import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function DoubtSolver() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const navigate = useNavigate();

  const submitQuestion = async () => {
    const res = await fetch(`${API}/doubt`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question })
    });
    const data = await res.json();
    setAnswer(data.answer || "No answer available");
  };

  return (
    <div className="container">
      <h1>Doubt Solver</h1>
      <textarea
        rows="4"
        placeholder="Ask your question here..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />
      <button onClick={submitQuestion}>Submit</button>
      {answer && (
        <div className="card">
          <h3>Answer</h3>
          <p>{answer}</p>
        </div>
      )}
      <button className="secondary" onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
    </div>
  );
}
