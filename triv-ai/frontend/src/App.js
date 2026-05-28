import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import SubjectPage from "./pages/SubjectPage";
import QuizPage from "./pages/QuizPage";
import DoubtSolver from "./pages/DoubtSolver";
import Leaderboard from "./pages/Leaderboard";
import News from "./pages/News";
import Profile from "./pages/Profile";
import Feedback from "./pages/Feedback";

function App() {
  const token = localStorage.getItem("token");

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={token ? <Navigate to="/dashboard" /> : <Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/" />} />
        <Route path="/subject" element={token ? <SubjectPage /> : <Navigate to="/" />} />
        <Route path="/quiz" element={token ? <QuizPage /> : <Navigate to="/" />} />
        <Route path="/doubt" element={token ? <DoubtSolver /> : <Navigate to="/" />} />
        <Route path="/leaderboard" element={token ? <Leaderboard /> : <Navigate to="/" />} />
        <Route path="/news" element={token ? <News /> : <Navigate to="/" />} />
        <Route path="/profile" element={token ? <Profile /> : <Navigate to="/" />} />
        <Route path="/feedback" element={token ? <Feedback /> : <Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
