import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    if (!user?.board || !user?.class) return;
    fetch(`${API}/subjects/${user.board}/${user.class}`)
      .then((res) => res.json())
      .then((data) => setSubjects(data || []));
  }, [user]);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="container">
      <h1>Dashboard</h1>
      <h3>{user.name}</h3>
      <p>{user.board} - Class {user.class}</p>
      <div className="row">
        <Link className="nav-link" to="/subject">Subjects</Link>
        <Link className="nav-link" to="/quiz">Quizzes</Link>
        <Link className="nav-link" to="/doubt">Doubt Solver</Link>
        <Link className="nav-link" to="/leaderboard">Leaderboard</Link>
        <Link className="nav-link" to="/news">News</Link>
        <Link className="nav-link" to="/feedback">Feedback</Link>
        <Link className="nav-link" to="/profile">Profile</Link>
      </div>
      <h3>Your Subjects</h3>
      {subjects.length === 0 ? (
        <p>No subjects available yet.</p>
      ) : (
        subjects.map((subject) => (
          <div key={subject._id} className="card">
            <h4>{subject.name}</h4>
            <p>{subject.board} / Class {subject.class}</p>
            <button onClick={() => navigate(`/quiz?subject=${encodeURIComponent(subject.name)}`)}>
              Start Quiz
            </button>
          </div>
        ))
      )}
      <button className="secondary" onClick={logout}>Logout</button>
    </div>
  );
}
