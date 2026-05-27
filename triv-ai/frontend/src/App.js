import React, { useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  const [user, setUser] = useState(null);
  return (
    <div>
      <h1>Triv.AI</h1>
      {!user ? <Login setUser={setUser} /> : <Dashboard user={user} />}
    </div>
  );
}
export default App;
