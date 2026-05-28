import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function SubjectPage() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    if (!user.board || !user.class) return;
    fetch(`${API}/subjects/${user.board}/${user.class}`)
      .then((res) => res.json())
      .then((data) => setSubjects(data || []));
  }, [user]);

  return (
    <div className="container">
      <h1>Subjects</h1>
      {subjects.length === 0 ? (
        <p>No subject data available.</p>
      ) : (
        subjects.map((subject) => (
          <div key={subject._id} className="card">
            <h3>{subject.name}</h3>
            <p>Board: {subject.board}</p>
            <p>Class: {subject.class}</p>
            <button onClick={() => navigate(`/quiz?subject=${encodeURIComponent(subject.name)}`)}>
              Take Quiz
            </button>
          </div>
        ))
      )}
      <button className="secondary" onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
    </div>
  );
}
