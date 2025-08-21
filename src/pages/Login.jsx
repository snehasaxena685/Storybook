import React from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Logged in successfully!");
  };

  return (
    <div className="container">
      <h2>Login Page</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username</label><br />
          <input type="text" placeholder="Enter username" required />
        </div>
        <div>
          <label>Password</label><br />
          <input type="password" placeholder="Enter password" required />
        </div>
        <button type="submit">Login</button>
      </form>
      <p>
        Don’t have an account?{" "}
        <span
          style={{ color: "blue", cursor: "pointer" }}
          onClick={() => navigate("/register")}
        >
          Register
        </span>
      </p>
    </div>
  );
}

export default Login;
