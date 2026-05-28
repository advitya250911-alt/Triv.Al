import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Feedback() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const sendFeedback = async () => {
    const res = await fetch(`${API}/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user: user.email, message })
    });
    const data = await res.json();
    setStatus(data.msg || "Feedback sent");
    setMessage("");
  };

  return (
    <div className="container">
      <h1>Feedback</h1>
      <textarea
        rows="4"
        placeholder="Send your feedback"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button onClick={sendFeedback}>Send Feedback</button>
      {status && <p>{status}</p>}
      <button className="secondary" onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
    </div>
  );
}
