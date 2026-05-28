import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../api";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function QuizPage() {
  const navigate = useNavigate();
  const query = useQuery();
  const subject = query.get("subject") || "";
  const [quizzes, setQuizzes] = useState([]);
  const [selected, setSelected] = useState(null);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState("");

  useEffect(() => {
    if (!subject) return;
    fetch(`${API}/quizzes/${encodeURIComponent(subject)}`)
      .then((res) => res.json())
      .then((data) => setQuizzes(data || []));
  }, [subject]);

  const checkAnswer = (question, selectedAnswer) => {
    setSelected(question);
    setAnswer(selectedAnswer);
    setResult(question.answer === selectedAnswer ? "Correct!" : `Wrong. Answer: ${question.answer}`);
  };

  return (
    <div className="container">
      <h1>Quiz</h1>
      <p>Subject: {subject || "Select a subject first"}</p>
      {quizzes.length === 0 ? (
        <p>No quizzes found. Try another subject or add content in the backend.</p>
      ) : (
        quizzes.map((quiz) => (
          <div key={quiz._id} className="card">
            <h3>{quiz.chapter || "Chapter"}</h3>
            {quiz.questions.map((question, index) => (
              <div key={index} className="card">
                <p>{index + 1}. {question.question}</p>
                {question.options.map((option) => (
                  <button
                    key={option}
                    onClick={() => checkAnswer(question, option)}
                    className={selected === question && answer === option ? "secondary" : ""}
                  >
                    {option}
                  </button>
                ))}
                {selected === question && <p>{result}</p>}
              </div>
            ))}
          </div>
        ))
      )}
      <button className="secondary" onClick={() => navigate("/subject")}>Select Subject</button>
    </div>
  );
}
