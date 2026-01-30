import React, { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Email:", email);
    console.log("Password:", password);
  };

  return (
    <div style={{ paddingTop: 120, maxWidth: 400, margin: "0 auto" }}>
      <h1 style={{ textAlign: "center" }}>Login</h1>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" }}>
        
        <label style={{ marginBottom: 6 }}>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            padding: 10,
            marginBottom: 20,
            borderRadius: 4,
            border: "1px solid #ccc",
          }}
        />

        <label style={{ marginBottom: 6 }}>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            padding: 10,
            marginBottom: 20,
            borderRadius: 4,
            border: "1px solid #ccc",
          }}
        />

        <button
          type="submit"
          style={{
            padding: 12,
            background: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
            fontSize: 16,
          }}
        >
          Sign In
        </button>
      </form>
    </div>
  );
};

export default Login;
