import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Leaderboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [leaders, setLeaders] = useState([]);

  useEffect(() => {
    if (!user.board) return;
    fetch(`${API}/leaderboard/${user.board}`)
      .then((res) => res.json())
      .then((data) => setLeaders(data || []));
  }, [user]);

  return (
    <div className="container">
      <h1>Leaderboard</h1>
      <p>Board: {user.board}</p>
      {leaders.length === 0 ? (
        <p>No leaderboard entries yet.</p>
      ) : (
        leaders.map((lead, index) => (
          <div key={lead._id || index} className="card">
            <h3>{index + 1}. {lead.name}</h3>
            <p>Score: {lead.totalScore}</p>
            <p>Fastest Time: {lead.fastestTime}</p>
          </div>
        ))
      )}
      <button className="secondary" onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
    </div>
  );
}
