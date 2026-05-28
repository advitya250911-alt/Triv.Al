import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function News() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [news, setNews] = useState([]);

  useEffect(() => {
    if (!user.board) return;
    fetch(`${API}/news/${user.board}`)
      .then((res) => res.json())
      .then((data) => setNews(data || []));
  }, [user]);

  return (
    <div className="container">
      <h1>Latest News</h1>
      {news.length === 0 ? (
        <p>No news items have been published.</p>
      ) : (
        news.map((item) => (
          <div key={item._id} className="card">
            <h3>{item.title}</h3>
            <p>{new Date(item.date).toLocaleDateString()}</p>
            <a href={item.link} target="_blank" rel="noreferrer">Read more</a>
          </div>
        ))
      )}
      <button className="secondary" onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
    </div>
  );
}
