import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="container">
      <h1>Profile</h1>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Board:</strong> {user.board}</p>
      <p><strong>Class:</strong> {user.class}</p>
      <p><strong>Country:</strong> {user.country}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
