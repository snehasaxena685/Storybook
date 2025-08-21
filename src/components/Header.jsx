import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <h2 className="logo">MyApp</h2>
      <nav>
        <Link to="/">Login</Link>
        <Link to="/register">Register</Link>
      </nav>
    </header>
  );
}

export default Header;
