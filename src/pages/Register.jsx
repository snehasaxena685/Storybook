import React from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Registered successfully!");
    navigate("/");
  };

  return (
    <div className="container">
      <h2>Register Page</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username</label><br />
          <input type="text" placeholder="Choose username" required />
        </div>
        <div>
          <label>Password</label><br />
          <input type="password" placeholder="Choose password" required />
        </div>
        <button type="submit">Register</button>
      </form>
      <p>
        Already have an account?{" "}
        <span
          style={{ color: "blue", cursor: "pointer" }}
          onClick={() => navigate("/")}
        >
          Login
        </span>
      </p>
    </div>
  );
}

export default Register;
