import React, { useState } from "react";

function Login({ setUser }) {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    password: "",
    class: "",
    board: "",
    state: "",
    country: "",
    school: ""
  });

  const signup = async () => {
    const res = await fetch("http://localhost:3000/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (data.user) setUser(data.user);
    else alert(data.error);
  };

  return (
    <div>
      <h2>Signup</h2>
      {Object.keys(form).map((key) => (
        <input
          key={key}
          placeholder={key}
          value={form[key]}
          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        />
      ))}
      <button onClick={signup}>Signup</button>
    </div>
  );
}

export default Login;
