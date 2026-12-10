import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        AI Interviewer
      </div>

      <div className="nav-links">

        <a href="#features">
          Features
        </a>

        <a href="#how-it-works">
          How It Works
        </a>

        <Link to="/login">
          Login
        </Link>

        <Link to="/register">
          <button className="nav-button">
            Get Started
          </button>
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;