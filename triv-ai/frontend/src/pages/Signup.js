import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    password: "",
    class: "",
    board: "",
    state: "",
    country: ""
  });
  const navigate = useNavigate();

  const signup = async () => {
    const res = await fetch(`${API}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    const data = await res.json();

    if (data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/dashboard");
    } else {
      alert(data.msg || "Signup failed");
    }
  };

  return (
    <div className="container">
      <h1>Create Account</h1>
      <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Mobile" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} />
      <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <input placeholder="Class" value={form.class} onChange={(e) => setForm({ ...form, class: e.target.value })} />
      <input placeholder="Board" value={form.board} onChange={(e) => setForm({ ...form, board: e.target.value })} />
      <input placeholder="State" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
      <input placeholder="Country" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} />
      <button onClick={signup}>Signup</button>
      <p>
        Already have an account? <Link to="/">Login</Link>
      </p>
    </div>
  );
}
