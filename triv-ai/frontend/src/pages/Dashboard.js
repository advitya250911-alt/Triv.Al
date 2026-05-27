import React, { useEffect, useState } from "react";

function Dashboard({ user }) {
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    fetch(`/subjects/${user.board}/${user.class}`)
      .then((res) => res.json())
      .then((data) => setSubjects(data.subjects || []));
  }, [user]);

  return (
    <div>
      <h2>Welcome {user.name} ({user.school})</h2>
      <h3>Your Subjects</h3>
      <ul>
        {subjects.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;
